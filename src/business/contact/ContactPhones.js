const { validateUser } = require('../../helpers/validationHelper');
class ContactPhoneBusiness {
    constructor(phoneRepository) {
        this.phoneRepository = phoneRepository;
    }

    async addPhone(contactId, phoneData, userId) {
        validateUser(userId);
        return this.phoneRepository.addPhone(contactId, userId, phoneData);
    }

    async updatePhone(contactId, phoneData, userId) {
        validateUser(userId);
        return this.phoneRepository.updatePhone(contactId, phoneData, userId);
    }

    async deletePhone(contactId, phoneId, userId) {
        validateUser(userId);
        return this.phoneRepository.deletePhone(contactId, phoneId, userId);
    }
}

module.exports = ContactPhoneBusiness;
