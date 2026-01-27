const { createContainer, asClass, asValue } = require('awilix');
const { getSequelizeInstance } = require('../database/databaseConnection');

// Repositories
const UserRepository = require('../repositories/user/userRepository');
const ContactRepository = require('../repositories/contact/contactRepository');
const PhoneRepository = require('../repositories/contact/phoneRepository');
const EmailRepository = require('../repositories/contact/emailRepository');
const AddressRepository = require('../repositories/contact/addressRepository');
const ImportJobRepository = require('../repositories/jobs/importJobRepository');
const AdminRepository = require('../repositories/admin/adminRepository');
const CronJobRepository = require('../repositories/jobs/cronJobRepository');
const CategoryRepository = require('../repositories/contact/categoryRepository');

// Services
const BlobService = require('../utilities/azureBlobService');

// Business Logic
const AuthBusinessLogic = require('../business/auth/AuthBusinessLogic');
const ContactBusinessLogic = require('../business/contact/Contact');
const ContactPhoneBusinessLogic = require('../business/contact/ContactPhones');
const ContactEmailBusinessLogic = require('../business/contact/ContactEmail');
const ContactAddressBusinessLogic = require('../business/contact/ContactAddress');
const AdminBusinessLogic = require('../business/admin/AdminBusinessLogic');
const DatabaseBackupJob = require('../business/jobs/databaseBackup');
const CleanupJob = require('../business/jobs/cleanupJob');
const ImportJob = require('../business/jobs/importJob');
const CategoryBusinessLogic = require('../business/contact/ContactCategory');

const container = createContainer();

// Shared instance
const sequelize = getSequelizeInstance();

container.register({
  sequelize: asValue(sequelize),

  // Repositories
  userRepository: asClass(UserRepository).singleton(),
  contactRepository: asClass(ContactRepository).singleton(),
  phoneRepository: asClass(PhoneRepository).singleton(),
  emailRepository: asClass(EmailRepository).singleton(),
  addressRepository: asClass(AddressRepository).singleton(),
  importJobRepository: asClass(ImportJobRepository).singleton(),
  adminRepository: asClass(AdminRepository).singleton(),
  cronJobRepository: asClass(CronJobRepository).singleton(),
  categoryRepository: asClass(CategoryRepository).singleton(),

  // Services
  blobService: asClass(BlobService).singleton(),

  // Business Logic
  authBL: asClass(AuthBusinessLogic).scoped(),
  contactBL: asClass(ContactBusinessLogic).scoped(),
  contactPhoneBL: asClass(ContactPhoneBusinessLogic).scoped(),
  contactEmailBL: asClass(ContactEmailBusinessLogic).scoped(),
  contactAddressBL: asClass(ContactAddressBusinessLogic).scoped(),
  adminBL: asClass(AdminBusinessLogic).scoped(),
  databaseBackupJobBL: asClass(DatabaseBackupJob).singleton(),
  cleanupJobBL: asClass(CleanupJob).singleton(),
  importJobBL: asClass(ImportJob).scoped(),
  categoryBL: asClass(CategoryBusinessLogic).scoped()
});

module.exports = container;
