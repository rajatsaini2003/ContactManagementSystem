const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');

class ContactPhoneBusiness {
  constructor(phoneRepository) {
    this.phoneRepository = phoneRepository;
  }

  async addPhone(contactId, phoneData, userId) {
    const result = await this.phoneRepository.addPhone(
      contactId,
      userId,
      phoneData
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Phone added to contact (phoneId=${result.id})`
    );

    return result;
  }

  async updatePhone(contactId, phoneId, phoneData, userId) {
    const updatedPhone = await this.phoneRepository.updatePhone(
      contactId, phoneId, phoneData, userId
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Phone updated for contact (phoneId=${phoneId})`
    );

    return updatedPhone;
  }

  async deletePhone(contactId, phoneId, userId) {
    await this.phoneRepository.deletePhone(
      contactId,
      phoneId,
      userId
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Phone removed from contact (phoneId=${phoneId})`
    );

    return true;
  }
}

module.exports = ContactPhoneBusiness;
