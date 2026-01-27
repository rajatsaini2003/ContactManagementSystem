# Contact Management API

A comprehensive RESTful API for managing contacts with features including authentication, contact CRUD operations, categories, search, and CSV import/export functionality. Built with Express.js, Sequelize ORM, and MSSQL database.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **Contact Management**: Full CRUD operations for contacts with support for multiple phones, emails, and addresses
- **Category Management**: Organize contacts with customizable categories
- **Import/Export**: Bulk import contacts via CSV and export to CSV format
- **Search & Filter**: Advanced search and category-based filtering
- **Admin Panel**: User management and activity logs for administrators
- **File Upload**: Avatar upload with Azure Blob Storage integration
- **Rate Limiting**: Built-in rate limiting for API security
- **Dependency Injection**: Clean architecture with Awilix DI container

## 📋 Prerequisites

- Node.js (v14 or higher)
- SQL Server (MSSQL)
- Azure Blob Storage account (for file uploads)
- npm or yarn

## 🔧 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd LnD.AIS.Rajat.HRM6048
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

## 🌍 Environment Variables

### Database Configuration
```
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
DB_SERVER=your_database_server
DB_PORT=1433
```

### JWT Authentication
```
JWT_SECRET_ACCESS=your_access_token_secret_min_32_characters
JWT_SECRET_REFRESH=your_refresh_token_secret_min_32_characters
JWT_EXPIRY_ACCESS=15m
JWT_EXPIRY_REFRESH=7d
```

### Azure Blob Storage
```
SAS_TOKEN=your_azure_sas_token
AZURE_STORAGE_ACCOUNT_NAME=your_storage_account_name
IMAGE_CONTAINER_NAME=avatars
ERRORS_CSV_CONTAINER_NAME=errors
IMPORTS_CSV_CONTAINER_NAME=imports
```

### Server Configuration
```
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
```

### Admin Seeder (Optional)
```
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_admin_password
```


4. Run database migrations and Seeder:
```bash
npm run migrate
```
```bash
npm run seed
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## 📚 API Documentation

Base URL: `http://localhost:3000/contact-management`

### 🔐 Authentication

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/refresh-token`

---

### 👤 Contacts

- `POST /contact`
- `GET /contact`
- `GET /contact/:id`
- `PATCH /contact/:id`
- `DELETE /contact/:id`
- `GET /contact/search`
- `GET /contact/filter/:id`
- `POST /contact/:id/avatar`

---

### 📞 Contact Phones

- `POST /contact/:id/phones`
- `PATCH /contact/:id/phones/:phoneId`
- `DELETE /contact/:id/phones/:phoneId`

---

### 📧 Contact Emails

- `POST /contact/:id/emails`
- `PATCH /contact/:id/emails/:emailId`
- `DELETE /contact/:id/emails/:emailId`

---

### 🏠 Contact Addresses

- `POST /contact/:id/addresses`
- `PATCH /contact/:id/addresses/:addressId`
- `DELETE /contact/:id/addresses/:addressId`

---

### 🏷️ Categories

- `POST /category`
- `GET /category`
- `PATCH /category/:id`
- `DELETE /category/:id`
- `POST /contact/:id/category/:categoryId`
- `DELETE /contact/:id/category/:categoryId`

---

### 📥 Import/Export

- `POST /contact/import`
- `GET /contact/import-job`
- `GET /contact/import-job/:id`
- `GET /contact/import-job/:id/errorFile`
- `GET /contact/export`

---

### 👥 Admin (Admin Role Required)

- `POST /admin/user`
- `GET /admin/user`
- `PATCH /admin/user/:id`
- `DELETE /admin/user/:id`
- `GET /admin/activityLogs/:id`

---

## 🏗️ Project Structure

```
src/
├── business/           # Business logic layer
├── config/            # Configuration files
├── container/         # Dependency injection container
├── controllers/       # Request handlers
├── database/          # Database models and migrations
├── exceptions/        # Custom error classes
├── helpers/           # Utility helpers
├── jobs/              # Background jobs
├── logger/            # Winston logger configuration
├── middleware/        # Express middleware
├── repositories/      # Data access layer
├── routes/            # API routes
├── utilities/         # Utility functions
├── validators/        # Request validation
└── workers/           # Worker processes
```

## 🛠️ Technologies Used

- **Express.js** - Web framework
- **Sequelize** - ORM for MSSQL
- **Awilix** - Dependency injection
- **JWT** - Authentication
- **Winston** - Logging
- **Azure Blob Storage** - File storage
- **Swagger** - API documentation
- **express-rate-limit** - Rate limiting
- **bcryptjs** - Password hashing

## 📝 Scripts

```bash
npm start        # Start production server
npm run dev      # Start development server with nodemon
npm run migrate  # Run database migrations
npm run seed     # Seed Admin User
npm run workers  # Start import worker process
```

## 🔒 Security Features

- JWT-based authentication with access and refresh tokens
- Password hashing with bcrypt
- Role-based access control (User/Admin)
- Rate limiting on authentication and API endpoints
- SQL injection protection via Sequelize ORM
- Secure file upload validation

## 📄 License

ISC

## 👨‍💻 Author

Rajat - Learning And Development - Backend - AIS
