const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');

class ContactAddressBusiness {
  constructor(addressRepository) {
    this.addressRepository = addressRepository;
  }

  async addAddress(contactId, addressData, userId) {
    const result = await this.addressRepository.addAddress(
      contactId,
      addressData,
      userId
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
    const updatedAddress = await this.addressRepository.updateAddress(
      contactId,
      addressId,
      addressData,
      userId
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
    const result = await this.addressRepository.deleteAddress(
      contactId,
      addressId,
      userId
    );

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
