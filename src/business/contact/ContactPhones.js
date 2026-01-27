const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');
const NotFoundException = require('../../exceptions/NotFoundException');
const SecurityException = require('../../exceptions/SecurityException');
const ValidationException = require('../../exceptions/ValidationException');

class ContactPhoneBusiness {
  constructor({ phoneRepository, contactRepository }) {
    this.phoneRepository = phoneRepository;
    this.contactRepository = contactRepository;
  }

  async addPhone(contactId, phoneData, userId) {
    // Verify contact exists and belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new NotFoundException('Contact');
    }

    // Check for duplicate phone number
    const duplicate = await this.phoneRepository.checkDuplicatePhone(contactId, phoneData.phoneNumber);
    if (duplicate) {
      throw new ValidationException(
        `Phone number ${phoneData.phoneNumber} already exists for this contact`
      );
    }

    const result = await this.phoneRepository.addPhone(
      contactId,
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
    // Verify phone exists
    const phone = await this.phoneRepository.getPhoneWithContact(contactId, phoneId);
    if (!phone) {
      throw new NotFoundException('Phone');
    }

    // Verify contact belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new SecurityException('Phone does not belong to user\'s contact');
    }

    const updatedPhone = await this.phoneRepository.updatePhone(
      phoneId, phoneData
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
    // Verify phone exists
    const phone = await this.phoneRepository.getPhoneWithContact(contactId, phoneId);
    if (!phone) {
      throw new NotFoundException('Phone');
    }

    // Verify contact belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new SecurityException('Phone does not belong to user\'s contact');
    }

    await this.phoneRepository.deletePhone(phoneId);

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
