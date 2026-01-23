const ValidationException = require('../../exceptions/ValidationException');
const NotFoundException = require('../../exceptions/NotFoundException');
const fs = require('node:fs');
const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');

class ContactBusiness {
  constructor(contactRepository, blobService, importJobRepository) {
    this.contactRepository = contactRepository;
    this.blobService = blobService;
    this.importJobRepository = importJobRepository;
  }

  async createContact(userId, contactData) {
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
    const page = Number.parseInt(queryData.page || 1, 10);
    const limit = Number.parseInt(queryData.limit || 10, 10);

    if (page < 1 || limit < 1 || limit > 100) {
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
