# API DOCUMENTATION
## AUTH API 
POST  ` /api/auth/register `  - Register new user

POST   `/api/auth/login  `  - User login

POST   `/api/auth/logout ` - User logout

POST   `/api/auth/forgot-password` - Request password reset

POST   `/api/auth/reset-password` - Reset password with token

GET    `/api/auth/verify-token` - Verify JWT token

POST   `/api/auth/refresh-token`- Refresh JWT token

## Contact  Basic CRUD
GET   ` /api/contact/getContacts  `  - Get all contacts (with pagination, search, filter)

GET    `/api/contact/:id` - Get single contact

POST  ` /api/contact/create `  - Create new contact

PUT    `/api/contact/updateContact/:id`  - Update contact

DELETE `/api/contact/deleteContact/:id` - Delete contact (soft delete)


## Batch operations
DELETE `/api/contacts/bulk`            - Bulk delete contacts

PUT    `/api/contacts/bulk`            - Bulk update contacts

## Search & Filter
GET    `/api/contacts/search`         - Advanced search

GET    `/api/contacts/filter`         - Filter by category/tag

## Categories & Tags
GET    `/api/contacts/categories`     - Get all categories

POST   `/api/contacts/categories`     - Create category

PUT    `/api/contacts/categories/:id` - Update category

DELETE `/api/contacts/categories/:id` - Delete category

POST   `/api/contacts/:id/tags`       - Add tag to contact

DELETE `/api/contacts/:id/tags/:tagId` - Remove tag from contact

## Favorites
PUT    `/api/contacts/:id/favorite`   - Toggle favorite status


## Import/Export
POST   `/api/contacts/import`         - Upload file for bulk import

GET    `/api/contacts/import/:jobId`  - Get import job status

GET    `/api/contacts/import/:jobId/errors` - Get import error report

POST   `/api/contacts/export`         - Export contacts to CSV

GET    `/api/contacts/export/template` - Download import template


## user 
GET    `/api/users/profile`           - Get current user profile

PUT    `/api/users/profile`           - Update current user profile

PUT    `/api/users/password  `        - Change password

DELETE `/api/users/account     `      - Delete own account

GET    `/api/users/activity`          - Get user activity logs
