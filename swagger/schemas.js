const joiToSwagger = require('joi-to-swagger');

// Import all Joi schemas
const { registrationSchema, loginSchema } = require('../src/validators/requestValidation/authSchema');
const { createContactSchema, updateContactSchema } = require('../src/validators/requestValidation/contactSchema');
const { phoneSchema, updatePhoneSchema } = require('../src/validators/requestValidation/phoneSchema');
const { emailSchema, updateEmailSchema } = require('../src/validators/requestValidation/emailSchema');
const { addressSchema, updateAddressSchema } = require('../src/validators/requestValidation/addressSchema');
const { createUserSchema, updateUserSchema } = require('../src/validators/requestValidation/adminSchema');
const { createCategorySchema, updateCategorySchema } = require('../src/validators/requestValidation/categorySchema');

/**
 * =====================================================
 * Request Schemas (Generated from Joi using joi-to-swagger)
 * =====================================================
 */
const requestSchemas = {
  // Auth Schemas
  RegisterRequest: joiToSwagger(registrationSchema).swagger,
  LoginRequest: joiToSwagger(loginSchema).swagger,

  // Contact Schemas
  CreateContactRequest: joiToSwagger(createContactSchema).swagger,
  UpdateContactRequest: joiToSwagger(updateContactSchema).swagger,

  // Phone Schemas
  AddPhoneRequest: joiToSwagger(phoneSchema).swagger,
  UpdatePhoneRequest: joiToSwagger(updatePhoneSchema).swagger,

  // Email Schemas
  AddEmailRequest: joiToSwagger(emailSchema).swagger,
  UpdateEmailRequest: joiToSwagger(updateEmailSchema).swagger,

  // Address Schemas
  AddAddressRequest: joiToSwagger(addressSchema).swagger,
  UpdateAddressRequest: joiToSwagger(updateAddressSchema).swagger,

  // Admin/User Schemas
  CreateUserRequest: joiToSwagger(createUserSchema).swagger,
  UpdateUserRequest: joiToSwagger(updateUserSchema).swagger,

  // Category Schemas
  CreateCategoryRequest: joiToSwagger(createCategorySchema).swagger,
  UpdateCategoryRequest: joiToSwagger(updateCategorySchema).swagger,
};

/**
 * =====================================================
 * Response Schemas
 * =====================================================
 */
const responseSchemas = {
  /* =========================
     Base Success Response
  ========================== */
  SuccessResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Success' },
      data: { type: 'object', nullable: true }
    },
    required: ['success', 'message']
  },

  /* =========================
     Auth Response Schemas
  ========================== */
  RegisterResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Created' },
      data: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
          name: { type: 'string', example: 'Rajat' },
          email: { type: 'string', example: 'rajat@gmail.com' },
          role: { type: 'string', example: 'user' },
          createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' }
        }
      }
    }
  },

  LoginResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'OK' },
      data: {
        type: 'object',
        properties: {
          user: {
            type: 'object',
            properties: {
              id: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
              name: { type: 'string', example: 'Rajat' },
              email: { type: 'string', example: 'rajat@gmail.com' },
              role: { type: 'string', example: 'user' }
            }
          },
          accessToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' }
        }
      }
    }
  },

  LogoutResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Logged out successfully' },
      data: { type: 'object', nullable: true }
    }
  },

  RefreshTokenResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Token refreshed successfully' },
      data: {
        type: 'object',
        properties: {
          accessToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' }
        }
      }
    }
  },

  /* =========================
     Contact Response Schemas
  ========================== */
  ContactResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Contact Created Successfully' },
      data: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          firstName: { type: 'string', example: 'John' },
          lastName: { type: 'string', example: 'Doe' },
          company: { type: 'string', example: 'Acme Corp', nullable: true },
          jobTitle: { type: 'string', example: 'Software Engineer', nullable: true },
          notes: { type: 'string', example: 'Important contact', nullable: true },
          avatarUrl: { type: 'string', example: 'https://blob.azure.com/avatars/123.jpg', nullable: true },
          isFavorite: { type: 'boolean', example: false },
          userId: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
          createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' },
          updatedAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' },
          phones: {
            type: 'array',
            items: { $ref: '#/components/schemas/PhoneResponse' }
          },
          emails: {
            type: 'array',
            items: { $ref: '#/components/schemas/EmailResponse' }
          },
          addresses: {
            type: 'array',
            items: { $ref: '#/components/schemas/AddressResponse' }
          },
          categories: {
            type: 'array',
            items: { $ref: '#/components/schemas/CategoryResponse' }
          }
        }
      }
    }
  },

  ContactListResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Contacts Fetched Successfully' },
      data: {
        type: 'object',
        properties: {
          data: {
            type: 'array',
            items: { $ref: '#/components/schemas/ContactResponse/properties/data' }
          },
          pagination: {
            type: 'object',
            properties: {
              currentPage: { type: 'integer', example: 1 },
              pageSize: { type: 'integer', example: 10 },
              totalCount: { type: 'integer', example: 100 },
              totalPages: { type: 'integer', example: 10 }
            }
          }
        }
      }
    }
  },

  SearchResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Search Successful' },
      data: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            firstName: { type: 'string', example: 'John' },
            lastName: { type: 'string', example: 'Doe' },
            company: { type: 'string', example: 'Acme Corp', nullable: true },
            jobTitle: { type: 'string', example: 'Software Engineer', nullable: true }
          }
        }
      }
    }
  },

  FilterResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Filter Contacts by Category' },
      data: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            firstName: { type: 'string', example: 'John' },
            lastName: { type: 'string', example: 'Doe' },
            company: { type: 'string', example: 'Acme Corp', nullable: true },
            jobTitle: { type: 'string', example: 'Software Engineer', nullable: true }
          }
        }
      }
    }
  },

  /* =========================
     Phone Response Schema
  ========================== */
  PhoneResponse: {
    type: 'object',
    properties: {
      id: { type: 'integer', example: 1 },
      contactId: { type: 'integer', example: 1 },
      phoneType: { type: 'string', enum: ['primary', 'secondary', 'work', 'mobile', 'home', 'other'], example: 'mobile' },
      phoneNumber: { type: 'string', example: '9876543210', description: 'Phone number with optional country code (e.g., 9876543210 or +919876543210)' },
      isPrimary: { type: 'boolean', example: true },
      createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' },
      updatedAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' }
    }
  },

  PhoneAddResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Phone Number Added Successfully' },
      data: { $ref: '#/components/schemas/PhoneResponse' }
    }
  },

  /* =========================
     Email Response Schema
  ========================== */
  EmailResponse: {
    type: 'object',
    properties: {
      id: { type: 'integer', example: 1 },
      contactId: { type: 'integer', example: 1 },
      emailType: { type: 'string', enum: ['primary', 'secondary', 'work', 'personal', 'other'], example: 'work' },
      emailAddress: { type: 'string', format: 'email', example: 'john.doe@company.com' },
      createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' },
      updatedAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' }
    }
  },

  EmailAddResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Email Added Successfully' },
      data: { $ref: '#/components/schemas/EmailResponse' }
    }
  },

  /* =========================
     Address Response Schema
  ========================== */
  AddressResponse: {
    type: 'object',
    properties: {
      id: { type: 'integer', example: 1 },
      contactId: { type: 'integer', example: 1 },
      addressType: { type: 'string', enum: ['home', 'work', 'other'], example: 'work' },
      streetAddress: { type: 'string', example: '123 Main Street' },
      streetAddress2: { type: 'string', example: 'Suite 100', nullable: true },
      city: { type: 'string', example: 'New York', nullable: true },
      stateProvince: { type: 'string', example: 'NY', nullable: true },
      postalCode: { type: 'string', example: '10001', nullable: true },
      country: { type: 'string', example: 'USA', nullable: true },
      createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' },
      updatedAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' }
    }
  },

  AddressAddResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Address Added Successfully' },
      data: { $ref: '#/components/schemas/AddressResponse' }
    }
  },

  /* =========================
     Category Response Schema
  ========================== */
  CategoryResponse: {
    type: 'object',
    properties: {
      id: { type: 'integer', example: 1 },
      name: { type: 'string', example: 'Work' },
      color: { type: 'string', example: '#FF5733', nullable: true },
      description: { type: 'string', example: 'Work related contacts', nullable: true },
      userId: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
      createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' },
      updatedAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' }
    }
  },

  CategoryCreateResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Category Created Successfully' },
      data: { $ref: '#/components/schemas/CategoryResponse' }
    }
  },

  CategoryListResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Categories Fetched Successfully' },
      data: {
        type: 'array',
        items: { $ref: '#/components/schemas/CategoryResponse' }
      }
    }
  },

  /* =========================
     User Response Schema (Admin)
  ========================== */
  UserResponse: {
    type: 'object',
    properties: {
      id: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
      name: { type: 'string', example: 'John Doe' },
      email: { type: 'string', format: 'email', example: 'john.doe@example.com' },
      role: { type: 'string', enum: ['user', 'admin', 'sys_admin'], example: 'user' },
      isActive: { type: 'boolean', example: true },
      createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' },
      updatedAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' }
    }
  },

  UserCreateResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'User Created Successfully' },
      data: { $ref: '#/components/schemas/UserResponse' }
    }
  },

  UserListResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Users Fetched Successfully' },
      data: {
        type: 'array',
        items: { $ref: '#/components/schemas/UserResponse' }
      }
    }
  },

  ActivityLogResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Activity Logs Fetched Successfully' },
      data: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            userId: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
            action: { type: 'string', example: 'LOGIN' },
            details: { type: 'object', nullable: true },
            createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' }
          }
        }
      }
    }
  },

  /* =========================
     Import Job Response Schema
  ========================== */
  ImportJobResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Import Request Has Been Accepted' },
      data: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          userId: { type: 'string', format: 'uuid', example: '550e8400-e29b-41d4-a716-446655440000' },
          status: { type: 'string', enum: ['pending', 'processing', 'completed', 'failed'], example: 'pending' },
          fileName: { type: 'string', example: 'contacts.csv' },
          totalRecords: { type: 'integer', example: 100, nullable: true },
          successCount: { type: 'integer', example: 95, nullable: true },
          errorCount: { type: 'integer', example: 5, nullable: true },
          errorFileUrl: { type: 'string', example: 'https://blob.azure.com/errors/123.csv', nullable: true },
          createdAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' },
          updatedAt: { type: 'string', format: 'date-time', example: '2026-01-06T10:30:00.000Z' }
        }
      }
    }
  },

  ImportJobListResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Import Jobs Fetched Successfully' },
      data: {
        type: 'array',
        items: { $ref: '#/components/schemas/ImportJobResponse/properties/data' }
      }
    }
  },

  /* =========================
     Delete Response Schema
  ========================== */
  DeleteResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Deleted Successfully' },
      data: { type: 'object', nullable: true }
    }
  },

  /* =========================
     Avatar Upload Response
  ========================== */
  AvatarUploadResponse: {
    type: 'object',
    properties: {
      success: { type: 'boolean', example: true },
      message: { type: 'string', example: 'Image Uploaded Successfully' },
      data: {
        type: 'object',
        properties: {
          avatarUrl: { type: 'string', example: 'https://blob.azure.com/avatars/123.jpg' }
        }
      }
    }
  },

  /* =====================================================
     ERROR SCHEMAS
  ====================================================== */
  InvalidJsonErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'Invalid JSON format in request body' },
      errorCode: { type: 'string', example: 'INVALID_JSON' }
    },
    required: ['message', 'errorCode']
  },

  ValidationErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: '"email" must be a valid email' },
      errorCode: { type: 'string', example: 'VALIDATION_ERROR' }
    },
    required: ['message', 'errorCode']
  },

  NotFoundErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'Resource not found' },
      errorCode: { type: 'string', example: 'NOT_FOUND' }
    },
    required: ['message', 'errorCode']
  },

  BusinessErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'User already exists with this email' },
      errorCode: { type: 'string', example: 'USER_ALREADY_EXISTS' }
    },
    required: ['message', 'errorCode']
  },

  SecurityErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'Token has expired' },
      errorCode: { type: 'string', example: 'SECURITY_VIOLATION' }
    },
    required: ['message', 'errorCode']
  },

  ForbiddenErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'No Token Provided' },
      errorCode: { type: 'string', example: 'SECURITY_VIOLATION' }
    },
    required: ['message', 'errorCode']
  },

  SystemErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'Service temporarily unavailable' },
      errorCode: { type: 'string', example: 'SYSTEM_FAILURE' }
    },
    required: ['message', 'errorCode']
  },

  InternalErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'Something went wrong' },
      errorCode: { type: 'string', example: 'INTERNAL_SERVER_ERROR' }
    },
    required: ['message', 'errorCode']
  }
};

/**
 * =====================================================
 * Security Schemes
 * =====================================================
 */
const securitySchemes = {
  BearerAuth: {
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'JWT',
    description: 'Enter JWT Bearer token'
  },
  CookieAuth: {
    type: 'apiKey',
    in: 'cookie',
    name: 'refreshToken',
    description: 'Refresh token stored in HttpOnly cookie'
  }
};

/**
 * =====================================================
 * Parameter Schemas
 * =====================================================
 */
const parameterSchemas = {
  IdParam: {
    name: 'id',
    in: 'path',
    required: true,
    schema: { type: 'integer', minimum: 1 },
    description: 'Resource ID'
  },
  UserIdParam: {
    name: 'id',
    in: 'path',
    required: true,
    schema: { type: 'string', format: 'uuid' },
    description: 'User UUID'
  },
  PhoneIdParam: {
    name: 'phoneId',
    in: 'path',
    required: true,
    schema: { type: 'integer', minimum: 1 },
    description: 'Phone ID'
  },
  EmailIdParam: {
    name: 'emailId',
    in: 'path',
    required: true,
    schema: { type: 'integer', minimum: 1 },
    description: 'Email ID'
  },
  AddressIdParam: {
    name: 'addressId',
    in: 'path',
    required: true,
    schema: { type: 'integer', minimum: 1 },
    description: 'Address ID'
  },
  CategoryIdParam: {
    name: 'categoryId',
    in: 'path',
    required: true,
    schema: { type: 'integer', minimum: 1 },
    description: 'Category ID'
  },
  PageParam: {
    name: 'page',
    in: 'query',
    schema: { type: 'integer', minimum: 1, default: 1 },
    description: 'Page number for pagination'
  },
  LimitParam: {
    name: 'limit',
    in: 'query',
    schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 },
    description: 'Number of items per page'
  },
  SearchKeywordParam: {
    name: 'keyword',
    in: 'query',
    schema: { type: 'string' },
    description: 'Search keyword'
  }
};

module.exports = {
  requestSchemas,
  responseSchemas,
  securitySchemes,
  parameterSchemas
};
