const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');

class ContactEmailBusiness {
  constructor(emailRepository) {
    this.emailRepository = emailRepository;
  }

  async addEmail(contactId, emailData, userId) {
    const result = await this.emailRepository.addEmail(
      contactId,
      emailData,
      userId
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
    const updatedEmail = await this.emailRepository.updateEmail(
      contactId,
      emailId,
      emailData,
      userId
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
    await this.emailRepository.deleteEmail(
      contactId,
      emailId,
      userId
    );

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
