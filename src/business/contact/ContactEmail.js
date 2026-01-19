
class ContactEmailBusiness {
    constructor(emailRepository) {
        this.emailRepository = emailRepository;
    }

    async addEmail(contactId, emailData, userId) {
        return this.emailRepository.addEmail(contactId, emailData, userId);
    }

    async updateEmail(contactId, emailData, userId) {
        return this.emailRepository.updateEmail(contactId, emailData, userId);
    }

    async deleteEmail(contactId, emailId, userId) {
        return this.emailRepository.deleteEmail(contactId, emailId, userId);
    }
}

module.exports = ContactEmailBusiness;
