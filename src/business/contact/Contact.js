const ValidationException = require('../../exceptions/ValidationException');
const NotFoundException = require('../../exceptions/NotFoundException');
const fs = require('node:fs');
class ContactBusiness {
    constructor(contactRepository, blobService, importJobRepository) {
        this.contactRepository = contactRepository;
        this.blobService = blobService;
        this.importJobRepository = importJobRepository;
    }

    async createContact(userId, contactData) {
        return this.contactRepository.createContact(userId, contactData);
    }

    async getAllContacts(userId, queryData) {
        const page = Number.parseInt(queryData.page || 1, 10);
        const limit = Number.parseInt(queryData.limit || 10, 10);

        if (page < 1 || limit < 1 || limit > 100) {
            throw new ValidationException("Invalid pagination parameters");
        }

        return this.contactRepository.getAllContacts(userId, page, limit);
    }

    async getContactById(userId, contactId) {
        const contact = await this.contactRepository.getContactById(userId, contactId);
        if (!contact) {
            throw new NotFoundException("Contact");
        }
        return contact;
    }

    async updateContactById(userId, contactId, contactData) {
        await this.getContactById(userId, contactId);
        return this.contactRepository.updateContactById(userId, contactId, contactData);
    }

    async deleteContactById(contactId, userId) {
        return this.contactRepository.deleteContactById(contactId, userId);
    }

    async uploadAvatar(userId, contactId, file){
        const blobName = `avatars/${userId}-${contactId}.png`;
        const imageUrl = await this.blobService.uploadStream(
            file.path,
            blobName,
            file.mimetype
        )
        fs.unlinkSync(file.path)
        return {
            "avatarUrl":imageUrl
        };
    }

    async bulkImport(userId, file) {
        const job = await this.importJobRepository.create({
            userId,
            filePath: file.path
        });
        return {jobId: job.id}
    }
  
    async getImportJob(userId, jobId){
        const result = await this.importJobRepository.getImportJob(userId, jobId);
        if(!result){
            throw new NotFoundException('Import Job');
        }
        return result
    }

    async getContactCSV(userId){
        const contacts = await this.contactRepository.getAllContactsForExport(userId);
        if(!contacts) throw new NotFoundException("Contacts")
        return contacts;
    }

}

module.exports = ContactBusiness;
