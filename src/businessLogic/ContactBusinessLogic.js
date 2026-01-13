const AppError = require('../exceptions/AppError');
const statusCode = require('../utilities/statusCodes.json')
const ValidationException = require('../exceptions/ValidationException');
const SecurityException = require('../exceptions/SecurityException');
const NotFoundException = require('../exceptions/NotFoundException');
class ContactBusinessLogic{
    constructor(contactRepository){
        this.contactRepository=contactRepository
    }
    async createContact(userId,contactData){
        const {firstName, lastName, phones} = contactData;
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        if(!firstName || !lastName || !phones || !phones.length){
            throw new ValidationException("All Fields Are Required");
        }

        const contact = await this.contactRepository.createContact(userId, contactData);
        return contact;
    }

    async getAllContacts(userId, queryData){
        const {page = 1, limit = 10} = queryData;  
        const pageNum = Number.parseInt(page, 10);
        const limitNum = Number.parseInt(limit, 10);
        
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        
        // Validate pagination params
        if(pageNum < 1 || limitNum < 1 || limitNum > 100) {
            throw new ValidationException("Invalid pagination parameters");
        }
        
        const contacts = await this.contactRepository.getAllContacts(userId, pageNum, limitNum);
        return contacts;
    }
    async getContactById(userId, contactId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const contact = await this.contactRepository.getContactById(userId, contactId);
        return contact;
    }
    async updateContactById(userId,contactId ,contactData){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const contact = this.getContactById(userId, contactId);
        if(!contact){
            throw new NotFoundException("Contact")
        }
        const updatedContact = await this.contactRepository.updateContactById(userId,contactId,contactData)
        return updatedContact;
    }

    async deleteContactById(contactId, userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.deleteContactById(contactId, userId);
        return result;
    }
    async addContactPhone(contactId, userId, phoneData){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.addPhone(contactId, userId, phoneData);
        return result;
    }
    async updateContactPhone(contactId, phoneData, userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.updatePhone(contactId, phoneData, userId);
        return result;
    }
    async deleteContactPhone(contactId,{phoneId} ,userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.deletePhone(contactId,phoneId, userId);
        return result;
    }
    async addContactEmail(contactId, emailData, userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.addEmail(contactId, emailData, userId);
        return result;
    }
    async updateContactEmail(contactId, emailData, userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.updateEmail(contactId, emailData, userId);
        return result;
    }
    async deleteContactEmail(contactId, {emailId}, userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.deleteEmail(contactId, emailId ,userId);
        return result;
    }
    async addContactAddress(contactId, addressData, userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.addAddress(contactId, addressData ,userId);
        return result;
    }
    async updateContactAddress(contactId, addressData, userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.updateAddress(contactId, addressData ,userId);
        return result;
    }
    async deleteContactAddress(contactId, {addressId}, userId){
        if(!userId){
            throw new SecurityException("User Details Not Found", statusCode.clientError.FORBIDDEN,"USER_ID_UNAVAILABLE")
        }
        const result = await this.contactRepository.deleteAddress(contactId, addressId ,userId);
        return result;
    }

}

module.exports = ContactBusinessLogic