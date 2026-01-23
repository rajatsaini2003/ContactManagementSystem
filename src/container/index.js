// Repositories
const UserRepository = require('../repositories/user/userRepository');
const ContactRepository = require('../repositories/contact/contactRepository');
const PhoneRepository = require('../repositories/contact/phoneRepository');
const EmailRepository = require('../repositories/contact/emailRepository');
const AddressRepository = require('../repositories/contact/addressRepository');
const ImportJobRepository = require('../repositories/jobs/importJobRepository');
const AdminRepository = require('../repositories/admin/adminRepository');
const CronJobRepository = require('../repositories/jobs/cronJobRepository.js');
const CategoryRepository = require('../repositories/contact/categoryRepository.js');

//Service
const BlobService = require('../utilities/azureBlobService');

// Business Logic
const AuthBusinessLogic = require('../business/auth/AuthBusinessLogic');
const ContactBusinessLogic = require('../business/contact/Contact');
const ContactPhoneBusinessLogic = require('../business/contact/ContactPhones');
const ContactEmailBusinessLogic = require('../business/contact/ContactEmail');
const ContactAddressBusinessLogic = require('../business/contact/ContactAddress');
const AdminBusinessLogic = require('../business/admin/AdminBusinessLogic.js');
const DatabaseBackupJob = require('../business/jobs/databaseBackup.js');
const CleanupJob = require('../business/jobs/cleanupJob.js');
const ImportJob = require('../business/jobs/importJob.js')
const CategoryBusinessLogic = require('../business/contact/ContactCategory.js')

const { getSequelizeInstance } = require("../database/databaseConnection");
const sequelize = getSequelizeInstance();

// Repository instances (singletons)
const userRepository = new UserRepository(sequelize);
const contactRepository = new ContactRepository(sequelize);
const phoneRepository = new PhoneRepository(sequelize);
const emailRepository = new EmailRepository(sequelize);
const addressRepository = new AddressRepository(sequelize);
const importJobRepository = new ImportJobRepository(sequelize);
const adminRepository = new AdminRepository(sequelize);
const cronJobRepository = new CronJobRepository(sequelize);
const categoryRepository = new CategoryRepository(sequelize);


//service Instances
const blobService = new BlobService();

// Business Logic instances
const authBL = new AuthBusinessLogic(userRepository)
const contactBL = new ContactBusinessLogic(contactRepository, blobService, importJobRepository);
const contactPhoneBL = new ContactPhoneBusinessLogic(phoneRepository);
const contactEmailBL = new ContactEmailBusinessLogic(emailRepository);
const contactAddressBL = new ContactAddressBusinessLogic(addressRepository);
const adminBL = new AdminBusinessLogic(adminRepository);
const databaseBackupJobBL = new DatabaseBackupJob(cronJobRepository);
const cleanupJobBL = new CleanupJob(cronJobRepository, blobService);
const importJobBL = new ImportJob(importJobRepository, contactRepository, blobService);
const categoryBL = new CategoryBusinessLogic(categoryRepository);

module.exports = {
  authBL,
  contactBL,
  contactPhoneBL,
  contactEmailBL,
  contactAddressBL,
  adminBL,
  databaseBackupJobBL,
  cleanupJobBL,
  importJobBL,
  categoryBL,
  sequelize
};
