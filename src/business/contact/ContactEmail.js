const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');
const NotFoundException = require('../../exceptions/NotFoundException');
const SecurityException = require('../../exceptions/SecurityException');
const ValidationException = require('../../exceptions/ValidationException');

class ContactEmailBusiness {
  constructor({ emailRepository, contactRepository }) {
    this.emailRepository = emailRepository;
    this.contactRepository = contactRepository;
  }

  async addEmail(contactId, emailData, userId) {
    // Verify contact exists and belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new NotFoundException('Contact');
    }

    // Check for duplicate email address
    const duplicate = await this.emailRepository.checkDuplicateEmail(contactId, emailData.emailAddress);
    if (duplicate) {
      throw new ValidationException(
        `Email address ${emailData.emailAddress} already exists for this contact`
      );
    }

    const result = await this.emailRepository.addEmail(
      contactId,
      emailData
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Email added to contact (emailId=${result.id})`
    );

    return result;
  }

  async updateEmail(contactId, emailId, emailData, userId) {
    // Verify email exists
    const email = await this.emailRepository.getEmailWithContact(contactId, emailId);
    if (!email) {
      throw new NotFoundException('Email');
    }

    // Verify contact belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new SecurityException('Email does not belong to user\'s contact');
    }

    const updatedEmail = await this.emailRepository.updateEmail(
      emailId,
      emailData
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Email updated for contact (emailId=${emailId})`
    );

    return updatedEmail;
  }

  async deleteEmail(contactId, emailId, userId) {
    // Verify email exists
    const email = await this.emailRepository.getEmailWithContact(contactId, emailId);
    if (!email) {
      throw new NotFoundException('Email');
    }

    // Verify contact belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new SecurityException('Email does not belong to user\'s contact');
    }

    await this.emailRepository.deleteEmail(emailId);

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Email removed from contact (emailId=${emailId})`
    );

    return true;
  }
}

module.exports = ContactEmailBusiness;
