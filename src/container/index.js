// Repositories
const UserRepository = require('../repositories/user/userRepository');
const ContactRepository = require('../repositories/contact/contactRepository');
const PhoneRepository = require('../repositories/contact/phoneRepository');
const EmailRepository = require('../repositories/contact/emailRepository');
const AddressRepository = require('../repositories/contact/addressRepository');
const ImportJobRepository = require('../repositories/contact/importJobRepository');

//Service
const BlobService = require('../utilities/azureBlobService');

// Business Logic
const AuthBusinessLogic = require('../business/auth/AuthBusinessLogic')
const ContactBusinessLogic = require('../business/contact/Contact');
const ContactPhoneBusinessLogic = require('../business/contact/ContactPhones');
const ContactEmailBusinessLogic = require('../business/contact/ContactEmail');
const ContactAddressBusinessLogic = require('../business/contact/ContactAddress');

const { getSequelizeInstance } = require("../database/databaseConnection");
const sequelize = getSequelizeInstance();

// Repository instances (singletons)
const userRepository = new UserRepository(sequelize);
const contactRepository = new ContactRepository(sequelize);
const phoneRepository = new PhoneRepository(sequelize);
const emailRepository = new EmailRepository(sequelize);
const addressRepository = new AddressRepository(sequelize);
const importJobRepository = new ImportJobRepository(sequelize);

//service Instances
const blobService = new BlobService();

// Business Logic instances
const authBL = new AuthBusinessLogic(userRepository)
const contactBL = new ContactBusinessLogic(contactRepository, blobService, importJobRepository);
const contactPhoneBL = new ContactPhoneBusinessLogic(phoneRepository);
const contactEmailBL = new ContactEmailBusinessLogic(emailRepository);
const contactAddressBL = new ContactAddressBusinessLogic(addressRepository);

module.exports = {
  authBL,
  contactBL,
  contactPhoneBL,
  contactEmailBL,
  contactAddressBL
};
