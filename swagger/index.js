const {
  requestSchemas,
  responseSchemas,
  securitySchemes,
  parameterSchemas
} = require('./schemas');

/**
 * =====================================================
 * Common Error Responses
 * =====================================================
 */
const commonErrorResponses = {
  400: {
    description: 'Validation error',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/ValidationErrorResponse' }
      }
    }
  },
  401: {
    description: 'Unauthorized - Invalid or missing token',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/SecurityErrorResponse' }
      }
    }
  },
  403: {
    description: 'Forbidden - Insufficient permissions',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/ForbiddenErrorResponse' }
      }
    }
  },
  404: {
    description: 'Resource not found',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/NotFoundErrorResponse' }
      }
    }
  },
  409: {
    description: 'Conflict - Business rule violation',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/BusinessErrorResponse' }
      }
    }
  },
  500: {
    description: 'Internal server error',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/InternalErrorResponse' }
      }
    }
  },
  503: {
    description: 'Service unavailable',
    content: {
      'application/json': {
        schema: { $ref: '#/components/schemas/SystemErrorResponse' }
      }
    }
  }
};

/**
 * =====================================================
 * Auth Paths
 * =====================================================
 */
const authPaths = {
  '/auth/register': {
    post: {
      summary: 'Register a new user',
      description: 'Create a new user account with name, email, and password',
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
              schema: { $ref: '#/components/schemas/RegisterResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        409: commonErrorResponses[409],
        500: commonErrorResponses[500],
        503: commonErrorResponses[503]
      }
    }
  },

  '/auth/login': {
    post: {
      summary: 'Login user',
      description: 'Authenticate user and receive access token. Refresh token is set as HttpOnly cookie.',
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
                example: 'refreshToken=abc123; HttpOnly; Secure; SameSite=None; Max-Age=604800'
              }
            }
          },
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LoginResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500],
        503: commonErrorResponses[503]
      }
    }
  },

  '/auth/logout': {
    post: {
      summary: 'Logout user',
      description: 'Invalidate refresh token and clear cookie',
      tags: ['Auth'],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: 'Logout successful',
          headers: {
            'Set-Cookie': {
              description: 'Clear refresh token cookie',
              schema: {
                type: 'string',
                example: 'refreshToken=; HttpOnly; Secure; SameSite=None; Max-Age=0'
              }
            }
          },
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LogoutResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  },

  '/auth/refresh-token': {
    post: {
      summary: 'Refresh access token',
      description: 'Get a new access token using the refresh token stored in cookie',
      tags: ['Auth'],
      security: [{ CookieAuth: [] }],
      responses: {
        200: {
          description: 'Token refreshed successfully',
          headers: {
            'Set-Cookie': {
              description: 'New HttpOnly refresh token cookie',
              schema: {
                type: 'string',
                example: 'refreshToken=xyz789; HttpOnly; Secure; SameSite=None; Max-Age=604800'
              }
            }
          },
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/RefreshTokenResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  }
};

/**
 * =====================================================
 * Contact Paths
 * =====================================================
 */
const contactPaths = {
  '/contact': {
    post: {
      summary: 'Create a new contact',
      description: 'Create a new contact with phones, emails, addresses, and categories',
      tags: ['Contacts'],
      security: [{ BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CreateContactRequest' }
          }
        }
      },
      responses: {
        201: {
          description: 'Contact created successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ContactResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    },
    get: {
      summary: 'Get all contacts',
      description: 'Retrieve all contacts for the authenticated user with pagination',
      tags: ['Contacts'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/PageParam' },
        { $ref: '#/components/parameters/LimitParam' }
      ],
      responses: {
        200: {
          description: 'Contacts fetched successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ContactListResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/search': {
    get: {
      summary: 'Search contacts',
      description: 'Search contacts by keyword (name, email, phone, company)',
      tags: ['Contacts'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/SearchKeywordParam' }
      ],
      responses: {
        200: {
          description: 'Search successful',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SearchResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/filter/{id}': {
    get: {
      summary: 'Filter contacts by category',
      description: 'Get all contacts that belong to a specific category',
      tags: ['Contacts'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      responses: {
        200: {
          description: 'Contacts filtered successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/FilterResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/import': {
    post: {
      summary: 'Bulk import contacts',
      description: 'Import multiple contacts from a CSV file. Only CSV format is supported.',
      tags: ['Contacts - Import/Export'],
      security: [{ BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'multipart/form-data': {
            schema: {
              type: 'object',
              properties: {
                file: {
                  type: 'string',
                  format: 'binary',
                  description: 'CSV file (.csv) containing contacts to import'
                }
              },
              required: ['file']
            }
          }
        }
      },
      responses: {
        202: {
          description: 'Import request accepted',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ImportJobResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/import-job': {
    get: {
      summary: 'Get all import jobs',
      description: 'Retrieve all import jobs for the authenticated user',
      tags: ['Contacts - Import/Export'],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: 'Import jobs fetched successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ImportJobListResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/import-job/{id}': {
    get: {
      summary: 'Get import job by ID',
      description: 'Retrieve a specific import job details',
      tags: ['Contacts - Import/Export'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      responses: {
        200: {
          description: 'Import job fetched successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ImportJobResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/import-job/{id}/errorFile': {
    get: {
      summary: 'Download import error file',
      description: 'Download CSV file containing rows that failed during import',
      tags: ['Contacts - Import/Export'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      responses: {
        200: {
          description: 'Error file downloaded successfully',
          content: {
            'text/csv': {
              schema: {
                type: 'string',
                format: 'binary'
              }
            }
          }
        },
        404: {
          description: 'No error file available',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SuccessResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/export': {
    get: {
      summary: 'Export contacts to CSV',
      description: 'Export all contacts to a CSV file',
      tags: ['Contacts - Import/Export'],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: 'CSV file generated successfully',
          headers: {
            'Content-Disposition': {
              description: 'Attachment filename',
              schema: {
                type: 'string',
                example: 'attachment; filename="contacts-export.csv"'
              }
            }
          },
          content: {
            'text/csv': {
              schema: {
                type: 'string',
                format: 'binary'
              }
            }
          }
        },
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/{id}': {
    get: {
      summary: 'Get contact by ID',
      description: 'Retrieve a specific contact with all related data',
      tags: ['Contacts'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      responses: {
        200: {
          description: 'Contact fetched successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ContactResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    },
    patch: {
      summary: 'Update contact',
      description: 'Update an existing contact',
      tags: ['Contacts'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdateContactRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'Contact updated successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ContactResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    },
    delete: {
      summary: 'Delete contact',
      description: 'Delete an existing contact',
      tags: ['Contacts'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      responses: {
        200: {
          description: 'Contact deleted successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/DeleteResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/{id}/category/{categoryId}': {
    post: {
      summary: 'Add category to contact',
      description: 'Associate a category with a contact',
      tags: ['Contacts - Categories'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' },
        { $ref: '#/components/parameters/CategoryIdParam' }
      ],
      responses: {
        200: {
          description: 'Category added to contact successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SuccessResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        409: commonErrorResponses[409],
        500: commonErrorResponses[500]
      }
    },
    delete: {
      summary: 'Remove category from contact',
      description: 'Remove a category association from a contact',
      tags: ['Contacts - Categories'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' },
        { $ref: '#/components/parameters/CategoryIdParam' }
      ],
      responses: {
        200: {
          description: 'Category removed from contact successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SuccessResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/{id}/avatar': {
    post: {
      summary: 'Upload contact avatar',
      description: 'Upload an avatar image for a contact',
      tags: ['Contacts'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'multipart/form-data': {
            schema: {
              type: 'object',
              properties: {
                file: {
                  type: 'string',
                  format: 'binary',
                  description: 'Image file (jpg, jpeg, png, gif)'
                }
              },
              required: ['file']
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Avatar uploaded successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AvatarUploadResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  }
};

/**
 * =====================================================
 * Contact Phone Paths
 * =====================================================
 */
const contactPhonePaths = {
  '/contact/{id}/phones': {
    post: {
      summary: 'Add phone to contact',
      description: 'Add a new phone number to an existing contact',
      tags: ['Contacts - Phones'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/AddPhoneRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'Phone added successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PhoneAddResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/{id}/phones/{phoneId}': {
    patch: {
      summary: 'Update contact phone',
      description: 'Update an existing phone number for a contact',
      tags: ['Contacts - Phones'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' },
        { $ref: '#/components/parameters/PhoneIdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdatePhoneRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'Phone updated successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/PhoneAddResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    },
    delete: {
      summary: 'Delete contact phone',
      description: 'Delete a phone number from a contact',
      tags: ['Contacts - Phones'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' },
        { $ref: '#/components/parameters/PhoneIdParam' }
      ],
      responses: {
        200: {
          description: 'Phone deleted successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/DeleteResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  }
};

/**
 * =====================================================
 * Contact Email Paths
 * =====================================================
 */
const contactEmailPaths = {
  '/contact/{id}/emails': {
    post: {
      summary: 'Add email to contact',
      description: 'Add a new email address to an existing contact',
      tags: ['Contacts - Emails'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/AddEmailRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'Email added successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/EmailAddResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/{id}/emails/{emailId}': {
    patch: {
      summary: 'Update contact email',
      description: 'Update an existing email address for a contact',
      tags: ['Contacts - Emails'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' },
        { $ref: '#/components/parameters/EmailIdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdateEmailRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'Email updated successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/EmailAddResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    },
    delete: {
      summary: 'Delete contact email',
      description: 'Delete an email address from a contact',
      tags: ['Contacts - Emails'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' },
        { $ref: '#/components/parameters/EmailIdParam' }
      ],
      responses: {
        200: {
          description: 'Email deleted successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/DeleteResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  }
};

/**
 * =====================================================
 * Contact Address Paths
 * =====================================================
 */
const contactAddressPaths = {
  '/contact/{id}/addresses': {
    post: {
      summary: 'Add address to contact',
      description: 'Add a new address to an existing contact',
      tags: ['Contacts - Addresses'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/AddAddressRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'Address added successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AddressAddResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  },

  '/contact/{id}/addresses/{addressId}': {
    patch: {
      summary: 'Update contact address',
      description: 'Update an existing address for a contact',
      tags: ['Contacts - Addresses'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' },
        { $ref: '#/components/parameters/AddressIdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdateAddressRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'Address updated successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AddressAddResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    },
    delete: {
      summary: 'Delete contact address',
      description: 'Delete an address from a contact',
      tags: ['Contacts - Addresses'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' },
        { $ref: '#/components/parameters/AddressIdParam' }
      ],
      responses: {
        200: {
          description: 'Address deleted successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/DeleteResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  }
};

/**
 * =====================================================
 * Category Paths
 * =====================================================
 */
const categoryPaths = {
  '/category': {
    post: {
      summary: 'Create a new category',
      description: 'Create a new category for organizing contacts',
      tags: ['Categories'],
      security: [{ BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CreateCategoryRequest' }
          }
        }
      },
      responses: {
        201: {
          description: 'Category created successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CategoryCreateResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        409: commonErrorResponses[409],
        500: commonErrorResponses[500]
      }
    },
    get: {
      summary: 'Get all categories',
      description: 'Retrieve all categories for the authenticated user',
      tags: ['Categories'],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: 'Categories fetched successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CategoryListResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        500: commonErrorResponses[500]
      }
    }
  },

  '/category/{id}': {
    patch: {
      summary: 'Update category',
      description: 'Update an existing category',
      tags: ['Categories'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdateCategoryRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'Category updated successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CategoryCreateResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    },
    delete: {
      summary: 'Delete category',
      description: 'Delete an existing category',
      tags: ['Categories'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/IdParam' }
      ],
      responses: {
        200: {
          description: 'Category deleted successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/DeleteResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  }
};

/**
 * =====================================================
 * Admin Paths
 * =====================================================
 */
const adminPaths = {
  '/admin/user': {
    post: {
      summary: 'Create a new user (Admin)',
      description: 'Create a new user account with specified role. Requires admin privileges.',
      tags: ['Admin - Users'],
      security: [{ BearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CreateUserRequest' }
          }
        }
      },
      responses: {
        201: {
          description: 'User created successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserCreateResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        403: commonErrorResponses[403],
        409: commonErrorResponses[409],
        500: commonErrorResponses[500]
      }
    },
    get: {
      summary: 'Get all users (Admin)',
      description: 'Retrieve all users in the system. Requires admin privileges.',
      tags: ['Admin - Users'],
      security: [{ BearerAuth: [] }],
      responses: {
        200: {
          description: 'Users fetched successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserListResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        403: commonErrorResponses[403],
        500: commonErrorResponses[500]
      }
    }
  },

  '/admin/user/{id}': {
    patch: {
      summary: 'Update user (Admin)',
      description: 'Update an existing user. Requires admin privileges.',
      tags: ['Admin - Users'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/UserIdParam' }
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdateUserRequest' }
          }
        }
      },
      responses: {
        200: {
          description: 'User updated successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserCreateResponse' }
            }
          }
        },
        400: commonErrorResponses[400],
        401: commonErrorResponses[401],
        403: commonErrorResponses[403],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    },
    delete: {
      summary: 'Delete user (Admin)',
      description: 'Delete an existing user. Requires admin privileges.',
      tags: ['Admin - Users'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/UserIdParam' }
      ],
      responses: {
        200: {
          description: 'User deleted successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/DeleteResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        403: commonErrorResponses[403],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  },

  '/admin/activityLogs/{id}': {
    get: {
      summary: 'Get user activity logs (Admin)',
      description: 'Retrieve activity logs for a specific user. Requires admin privileges.',
      tags: ['Admin - Users'],
      security: [{ BearerAuth: [] }],
      parameters: [
        { $ref: '#/components/parameters/UserIdParam' }
      ],
      responses: {
        200: {
          description: 'Activity logs fetched successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ActivityLogResponse' }
            }
          }
        },
        401: commonErrorResponses[401],
        403: commonErrorResponses[403],
        404: commonErrorResponses[404],
        500: commonErrorResponses[500]
      }
    }
  }
};

/**
 * =====================================================
 * Swagger Document
 * =====================================================
 */
const swaggerDocument = {
  openapi: '3.0.3',
  info: {
    title: 'Contact Management System API',
    version: '1.0.0',
    description: `
## Overview
A comprehensive Contact Management System API that allows users to manage their contacts, including phones, emails, addresses, and categories.

## Authentication
This API uses JWT Bearer tokens for authentication. After logging in, include the access token in the Authorization header:
\`\`\`
Authorization: Bearer <access_token>
\`\`\`

Refresh tokens are stored in HttpOnly cookies and automatically handled by the browser.

## Features
- **Authentication**: User registration, login, logout, and token refresh
- **Contacts**: CRUD operations for contacts with support for multiple phones, emails, and addresses
- **Categories**: Organize contacts into categories with custom colors
- **Import/Export**: Bulk import contacts via CSV and export all contacts
- **Admin**: User management and activity logging (admin only)
    `,
    contact: {
      name: 'API Support',
      email: 'support@contactmanagement.com'
    }
  },

  servers: [
    {
      url: 'http://localhost:3000/contact-management',
      description: 'Local Development Server'
    }
  ],

  tags: [
    { name: 'Auth', description: 'Authentication endpoints' },
    { name: 'Contacts', description: 'Contact management endpoints' },
    { name: 'Contacts - Phones', description: 'Contact phone management' },
    { name: 'Contacts - Emails', description: 'Contact email management' },
    { name: 'Contacts - Addresses', description: 'Contact address management' },
    { name: 'Contacts - Categories', description: 'Contact category associations' },
    { name: 'Contacts - Import/Export', description: 'Bulk import and export operations' },
    { name: 'Categories', description: 'Category management endpoints' },
    { name: 'Admin - Users', description: 'Admin user management endpoints' }
  ],

  paths: {
    ...authPaths,
    ...contactPaths,
    ...contactPhonePaths,
    ...contactEmailPaths,
    ...contactAddressPaths,
    ...categoryPaths,
    ...adminPaths
  },

  components: {
    schemas: {
      ...requestSchemas,
      ...responseSchemas
    },
    securitySchemes: securitySchemes,
    parameters: parameterSchemas
  }
};

module.exports = swaggerDocument;
