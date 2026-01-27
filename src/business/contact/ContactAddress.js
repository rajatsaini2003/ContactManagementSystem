const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');
const NotFoundException = require('../../exceptions/NotFoundException');
const SecurityException = require('../../exceptions/SecurityException');

class ContactAddressBusiness {
  constructor({ addressRepository, contactRepository }) {
    this.addressRepository = addressRepository;
    this.contactRepository = contactRepository;
  }

  async addAddress(contactId, addressData, userId) {
    // Verify contact exists and belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new NotFoundException('Contact');
    }

    const result = await this.addressRepository.addAddress(
      contactId,
      addressData
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Address added to contact (addressId=${result.id})`
    );

    return result;
  }

  async updateAddress(contactId, addressId, addressData, userId) {
    // Verify address exists
    const address = await this.addressRepository.getAddressWithContact(contactId, addressId);
    if (!address) {
      throw new NotFoundException('Address');
    }

    // Verify contact belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new SecurityException('Address does not belong to user\'s contact');
    }

    const updatedAddress = await this.addressRepository.updateAddress(
      addressId,
      addressData
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Address updated for contact (addressId=${addressId})`
    );

    return updatedAddress;
  }

  async deleteAddress(contactId, addressId, userId) {
    // Verify address exists
    const address = await this.addressRepository.getAddressWithContact(contactId, addressId);
    if (!address) {
      throw new NotFoundException('Address');
    }

    // Verify contact belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new SecurityException('Address does not belong to user\'s contact');
    }

    const result = await this.addressRepository.deleteAddress(addressId);

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CONTACT',
      contactId,
      `Address removed from contact (addressId=${addressId})`
    );

    return result;
  }
}

module.exports = ContactAddressBusiness;
