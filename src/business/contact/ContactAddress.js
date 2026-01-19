
class ContactAddressBusiness {
    constructor(addressRepository) {
        this.addressRepository = addressRepository;
    }

    async addAddress(contactId, addressData, userId) {
        return this.addressRepository.addAddress(contactId, addressData, userId);
    }

    async updateAddress(contactId, addressData, userId) {
        return this.addressRepository.updateAddress(contactId, addressData, userId);
    }

    async deleteAddress(contactId, addressId, userId) {
        return this.addressRepository.deleteAddress(contactId, addressId, userId);
    }
}

module.exports = ContactAddressBusiness;
