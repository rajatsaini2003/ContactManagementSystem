const ValidationException = require('../../exceptions/ValidationException');
const NotFoundException = require('../../exceptions/NotFoundException');
const fs = require('node:fs');
const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');
const constantsConfig = require('../../config/constantsConfig');

class ContactBusiness {
  constructor({ contactRepository, blobService, importJobRepository, categoryRepository }) {
    this.contactRepository = contactRepository;
    this.blobService = blobService;
    this.importJobRepository = importJobRepository;
    this.categoryRepository = categoryRepository;
  }

  async createContact(userId, contactData) {
    // Check for duplicate contact by primary phone
    const primaryPhone = contactData.phones?.[0]?.phoneNumber;
    if (primaryPhone) {
      const duplicate = await this.contactRepository.findDuplicate(primaryPhone, userId);
      if (duplicate) {
        throw new ValidationException(
          `Contact with phone number ${primaryPhone} already exists`
        );
      }
    }

    // Validate phones if provided
    if (contactData.phones?.length) {
      // Check for duplicate phone numbers within the input
      const phoneNumbers = contactData.phones.map(p => p.phoneNumber);
      const uniquePhones = new Set(phoneNumbers);
      if (uniquePhones.size !== phoneNumbers.length) {
        throw new ValidationException('Duplicate phone numbers are not allowed');
      }

      // Ensure only one phone is marked as primary
      const primaryPhones = contactData.phones.filter(p => p.isPrimary === true);
      if (primaryPhones.length > 1) {
        throw new ValidationException('Only one phone can be marked as primary');
      }
    }

    // Validate emails if provided
    if (contactData.emails?.length) {
      // Check for duplicate email addresses within the input
      const emailAddresses = contactData.emails.map(e => e.emailAddress.toLowerCase());
      const uniqueEmails = new Set(emailAddresses);
      if (uniqueEmails.size !== emailAddresses.length) {
        throw new ValidationException('Duplicate email addresses are not allowed');
      }
    }

    // Validate categories if provided
    if (contactData.categoryIds?.length) {
      const categories = await this.categoryRepository.validateCategories(
        contactData.categoryIds,
        userId
      );
      if (categories.length !== contactData.categoryIds.length) {
        throw new ValidationException(
          'One or more categories are invalid or do not belong to the user'
        );
      }
    }

    const contact = await this.contactRepository.createContact(
      userId,
      contactData
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.CREATE,
      'CONTACT',
      contact.id,
      'Contact created'
    );

    return contact;
  }

  async getAllContacts(userId, queryData) {
    const page = parseInt(queryData.page, 10) || constantsConfig.PAGINATION_DEFAULT_PAGE;
    const limit = parseInt(queryData.limit, 10) || constantsConfig.PAGINATION_DEFAULT_LIMIT;

    if (page < 1 || limit < 1 || limit > constantsConfig.PAGINATION_MAX_LIMIT) {
      throw new ValidationException('Invalid pagination parameters');
    }

    return this.contactRepository.getAllContacts(userId, page, limit);
  }

  async getContactById(userId, contactId) {
    const contact = await this.contactRepository.getContactById(
      userId,
      contactId
    );

    if (!contact) {
      throw new NotFoundException('Contact');
    }

    return contact;
  }

  async updateContactById(userId, contactId, contactData) {
    await this.getContactById(userId, contactId);

    const updatedContact =
      await this.contactRepository.updateContactById(
        userId,
        contactId,
        contactData
      );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      'Contact updated'
    );

    return updatedContact;
  }

  async deleteContactById(contactId, userId) {
    await this.getContactById(userId, contactId);

    const deletedContact =
      await this.contactRepository.deleteContactById(
        contactId,
        userId
      );
      if (!deletedContact) {
        throw new NotFoundException('Contact');
      }

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.DELETE,
      'CONTACT',
      contactId,
      'Contact deleted'
    );

    return deletedContact;
  }

  async uploadAvatar(userId, contactId, file) {
    await this.getContactById(userId, contactId)
    const blobName = `avatars/${userId}-${contactId}.png`;

    const imageUrl = await this.blobService.uploadImage(
      file.path,
      blobName,
      file.mimetype
    );

    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      'Contact avatar updated'
    );

    return { avatarUrl: imageUrl };
  }

  async getContactCSV(userId) {
    const contacts =
      await this.contactRepository.getAllContactsForExport(userId);

    if (!contacts) {
      throw new NotFoundException('Contacts');
    }

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.EXPORT,
      'CONTACT',
      null,
      'Contacts exported'
    );

    return contacts;
  }
  async getImportErrorFile(jobId, userId){
    
    const url = await this.importJobRepository.getImportErrorFile(jobId, userId);
    
    if (!url) {
      return null;
    }

    // Download the error file from blob storage
    const fileBuffer = await this.blobService.downloadErrorCSV(url);
    
    if (!fileBuffer) {
      return null;
    }

    return fileBuffer;
  }

  async search(userId, keyword){
    const result = await this.contactRepository.search(userId, keyword);
    return result;
  }

  async filterByCategory(categoryId, userId){
    const result = await this.contactRepository.filterByCategory(userId, categoryId);
    if(!result?.length){
      throw new NotFoundException('Contact with given category');
    }
    return result;
  }
}

module.exports = ContactBusiness;
