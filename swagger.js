const joiToSwagger = require('joi-to-swagger');
const {
  registrationSchema,
  loginSchema
} = require('./src/validators/requestValidation/authSchema');

/**
 * =====================================================
 * Swagger Components (Schemas)
 * =====================================================
 */
const swaggerComponents = {
  schemas: {
    /* =========================
       Request Schemas (Joi)
    ========================== */
    RegisterRequest: joiToSwagger(registrationSchema).swagger,
    LoginRequest: joiToSwagger(loginSchema).swagger,

    /* =========================
       Base Success Response
       (statusCode is dynamic)
    ========================== */
    SuccessResponse: {
      type: 'object',
      properties: {
        statusCode: {
          type: 'integer',
          description: 'HTTP status code of the response',
          example: 200 // overridden per route
        },
        message: {
          type: 'string',
          example: 'Success'
        },
        data: {
          type: 'object',
          nullable: true
        }
      },
      required: ['statusCode', 'message']
    },

    /* =========================
       Register Success Response
    ========================== */
    RegisterResponse: {
      allOf: [
        { $ref: '#/components/schemas/SuccessResponse' },
        {
          type: 'object',
          properties: {
            statusCode: {
              example: 201
            },
            data: {
              type: 'object',
              properties: {
                id: { type: 'integer', example: 1 },
                name: { type: 'string', example: 'Rajat' },
                email: { type: 'string', example: 'rajat@gmail.com' },
                role: { type: 'string', example: 'USER' },
                createdAt: {
                  type: 'string',
                  format: 'date-time',
                  example: '2026-01-06T10:30:00.000Z'
                }
              }
            }
          }
        }
      ]
    },

    /* =========================
       Login Success Response
    ========================== */
    LoginResponse: {
      allOf: [
        { $ref: '#/components/schemas/SuccessResponse' },
        {
          type: 'object',
          properties: {
            statusCode: {
              example: 200
            },
            data: {
              type: 'object',
              properties: {
                user: {
                  type: 'object',
                  properties: {
                    id: { type: 'integer', example: 1 },
                    name: { type: 'string', example: 'Rajat' },
                    email: { type: 'string', example: 'rajat@gmail.com' },
                    role: { type: 'string', example: 'USER' }
                  }
                },
                accessToken: {
                  type: 'string',
                  example:
                    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
                }
              }
            }
          }
        }
      ]
    },

    /* =====================================================
       ERROR SCHEMAS (MATCH GLOBAL ERROR HANDLER)
    ====================================================== */

    ValidationErrorResponse: {
      type: 'object',
      properties: {
        statusCode: { type: 'integer', example: 400 },
        message: { type: 'string', example: 'Validation failed' },
        errorCode: { type: 'string', example: 'VALIDATION_ERROR' },
        details: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              field: { type: 'string', example: 'email' },
              message: {
                type: 'string',
                example: '"email" must be a valid email'
              },
              type: { type: 'string', example: 'string.email' }
            }
          }
        }
      },
      required: ['statusCode', 'message', 'errorCode', 'details']
    },

    BusinessErrorResponse: {
      type: 'object',
      properties: {
        statusCode: { type: 'integer', example: 409 },
        message: {
          type: 'string',
          example: 'User already exists with this email'
        },
        errorCode: {
          type: 'string',
          example: 'USER_ALREADY_EXISTS'
        }
      },
      required: ['statusCode', 'message', 'errorCode']
    },

    SecurityErrorResponse: {
      type: 'object',
      properties: {
        statusCode: { type: 'integer', example: 401 },
        message: { type: 'string', example: 'Unauthorized access' },
        errorCode: {
          type: 'string',
          example: 'SECURITY_VIOLATION'
        }
      },
      required: ['statusCode', 'message', 'errorCode']
    },

    SystemErrorResponse: {
      type: 'object',
      properties: {
        statusCode: { type: 'integer', example: 503 },
        message: {
          type: 'string',
          example: 'Service temporarily unavailable'
        },
        errorCode: { type: 'string', example: 'SYSTEM_FAILURE' }
      },
      required: ['statusCode', 'message', 'errorCode']
    },

    InternalErrorResponse: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: false },
        statusCode: { type: 'integer', example: 500 },
        message: { type: 'string', example: 'Something went wrong' },
        errorCode: {
          type: 'string',
          example: 'INTERNAL_SERVER_ERROR'
        }
      },
      required: ['success', 'statusCode', 'message', 'errorCode']
    }
  }
};

/**
 * =====================================================
 * Swagger Document
 * =====================================================
 */
const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'Contact Management System',
    version: '1.0.0',
    description: 'Authentication APIs for Contact Management System'
  },

  servers: [
    {
      url: 'http://localhost:3000/contact-management',
      description: 'Local server'
    }
  ],

  paths: {
    'auth/register': {
      post: {
        summary: 'Register user',
        tags: ['Auth'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/RegisterRequest' }
            }
          }
        },
        responses: {
          201: {
            description: 'User registered successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/RegisterResponse'
                }
              }
            }
          },
          400: {
            description: 'Validation error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ValidationErrorResponse'
                }
              }
            }
          },
          409: {
            description: 'User already exists',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/BusinessErrorResponse'
                }
              }
            }
          },
          503: {
            description: 'Service unavailable',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/SystemErrorResponse'
                }
              }
            }
          },
          500: {
            description: 'Unexpected server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/InternalErrorResponse'
                }
              }
            }
          }
        }
      }
    },

    'auth/login': {
      post: {
        summary: 'Login user',
        tags: ['Auth'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LoginRequest' }
            }
          }
        },
        responses: {
          200: {
            description: 'Login successful',
            headers: {
              'Set-Cookie': {
                description: 'HttpOnly refresh token cookie',
                schema: {
                  type: 'string',
                  example:
                    'refreshToken=abc123; HttpOnly; Secure; SameSite=None'
                }
              }
            },
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/LoginResponse'
                }
              }
            }
          },
          400: {
            description: 'Validation error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ValidationErrorResponse'
                }
              }
            }
          },
          401: {
            description: 'Unauthorized access',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/SecurityErrorResponse'
                }
              }
            }
          },
          404: {
            description: 'User not found',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/BusinessErrorResponse'
                }
              }
            }
          },
          503: {
            description: 'Service unavailable',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/SystemErrorResponse'
                }
              }
            }
          },
          500: {
            description: 'Unexpected server error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/InternalErrorResponse'
                }
              }
            }
          }
        }
      }
    }
  },

  components: swaggerComponents
};

module.exports = swaggerDocument;
