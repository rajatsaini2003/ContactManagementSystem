const { QueryTypes } = require("sequelize");
const contactQueries = require('../../utilities/sqlQueries/contactQueries');
const NotFoundException = require('../../exceptions/NotFoundException');
const ValidationException = require('../../exceptions/ValidationException');
const phoneQueries = require("../../utilities/sqlQueries/phoneQueries");
const addressQueries = require("../../utilities/sqlQueries/addressQueries");
const emailQueries = require('../../utilities/sqlQueries/emailQueries');
const categoryQueries  = require("../../utilities/sqlQueries/categoryQueries");
const transformContactsForExport = require('../../helpers/transformContactsForExport');
class ContactRepository {
    constructor(sequelize) {
        this.sequelize = sequelize;
    }
    async createContact(userId, contactData) {
        const transaction = await this.sequelize.transaction();
        try {
            const result = await this.insertIfNotDuplicate(userId, contactData, transaction);
            await transaction.commit();
            return result;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
    async findDuplicate(primaryPhone, userId, transaction) {
        if (!primaryPhone) {
            return null;
        }
        
        const [result] = await this.sequelize.query(
            contactQueries.FIND_DUPLICATE,
            {
                replacements: {
                    primaryPhone,
                    userId
                },
                type: QueryTypes.SELECT,
                transaction
            }
        );
        
        return result || null;
    }
    async insertIfNotDuplicate(userId, contactData, transaction) {
            const primaryPhone = contactData.phones?.[0]?.phoneNumber;
            const exists = await this.findDuplicate(
                primaryPhone,
                userId,
                transaction
            );

            if(exists){
                throw new ValidationException(
                    `Contact with phone number ${primaryPhone} already exists`
                );
            }
            // 1 Create contact
            const [result] = await this.sequelize.query(
            contactQueries.INSERT_CONTACT,
            {
                replacements: {
                userId,
                firstName: contactData.firstName,
                lastName: contactData.lastName,
                company: contactData.company ?? null,
                jobTitle: contactData.jobTitle ?? null,
                notes: contactData.notes ?? null,
                avatarUrl: contactData.avatarUrl ?? null,
                isFavorite: contactData.isFavorite ?? false
                },
                transaction
            }
            );

            // MSSQL returns inserted id like this
            const contactRes = result[0];
            const contactId = contactRes.id;
            
            // 2 Phones - validate duplicates and ensure only one primary
            let contactPhonesRes=[]
            if (contactData.phones?.length) {
                // Check for duplicate phone numbers within the input
                const phoneNumbers = contactData.phones.map(p => p.phoneNumber);
                const uniquePhones = new Set(phoneNumbers);
                if (uniquePhones.size !== phoneNumbers.length) {
                    throw new ValidationException('Duplicate phone numbers are not allowed');
                }

                // Ensure only one phone is marked as primary
                const primaryPhones = contactData.phones.filter(p => p.isPrimary === true);
                if (primaryPhones.length > 1) {
                    throw new ValidationException('Only one phone can be marked as primary');
                }

                for (const phone of contactData.phones) {
                    const [result] =await this.sequelize.query(
                    phoneQueries.INSERT_PHONE,
                    {
                        replacements: {
                        contactId,
                        phoneType: phone.phoneType,
                        phoneNumber: phone.phoneNumber,
                        isPrimary: phone.isPrimary ?? false
                        },
                        type:QueryTypes.INSERT,
                        transaction
                    }
                    );
                    contactPhonesRes.push(result[0])
                }
            }
            
            // 3 Emails - validate duplicates
            const contactEmailRes = [];
            if (contactData.emails?.length) {
                // Check for duplicate email addresses within the input
                const emailAddresses = contactData.emails.map(e => e.emailAddress.toLowerCase());
                const uniqueEmails = new Set(emailAddresses);
                if (uniqueEmails.size !== emailAddresses.length) {
                    throw new ValidationException('Duplicate email addresses are not allowed');
                }
                for (const email of contactData.emails) {
                    const [result] = await this.sequelize.query(
                        emailQueries.INSERT_EMAIL,
                        {
                            replacements: {
                            contactId,
                            emailType: email.emailType,
                            emailAddress: email.emailAddress
                            },
                            type:QueryTypes.INSERT,
                            transaction
                        }
                    );
                    contactEmailRes.push(result[0])
                }
            }

            // 4 Addresses
            const contactAddressRes = []
            if (contactData.addresses?.length) {
            for (const address of contactData.addresses) {
                const [result] = await this.sequelize.query(
                addressQueries.INSERT_ADDRESS,
                {
                    replacements: {
                    contactId,
                    addressType: address.addressType,
                    streetAddress: address.streetAddress ?? null,
                    streetAddress2: address.streetAddress2 ?? null,
                    city: address.city ?? null,
                    stateProvince: address.stateProvince ?? null,
                    postalCode: address.postalCode ?? null,
                    country: address.country ?? null
                    },
                    type:QueryTypes.INSERT,
                    transaction
                }
                );
                contactAddressRes.push(result[0]);
            }
            }

            // 5 Categories validation
            let contactCategoryRes = []
            if (contactData.categoryIds?.length) {
                const categories = await this.sequelize.query(
                    categoryQueries.VALIDATE_CATEGORIES,
                    {
                    replacements: {
                        categoryIds: contactData.categoryIds,
                        userId
                    },
                    type: QueryTypes.SELECT,
                    transaction
                    }
                );

                if (categories.length !== contactData.categoryIds.length) {
                    throw new ValidationException(
                    "One or more categories are invalid or do not belong to the user"
                    );
                }
                // insertion
                for (const categoryId of contactData.categoryIds) {
                await this.sequelize.query(
                    categoryQueries.INSERT_CATEGORY,
                    {
                    replacements: { contactId, categoryId },
                    type: QueryTypes.INSERT,
                    transaction
                    }
                );
                contactCategoryRes.push({contactId,categoryId});
    
                }
            }


            return {
                ...contactRes,
                phones:contactPhonesRes,
                emails:contactEmailRes,
                addresses: contactAddressRes,
                categories: contactCategoryRes,
            };
    } 


    async getAllContacts(userId, page, limit){
        const offset = (page - 1) * limit;
        
        // Get total count
        const [countResult] = await this.sequelize.query(
            contactQueries.GET_CONTACTS_COUNT,
            {
                replacements: { userId },
                type: QueryTypes.SELECT
            }
        );
        const totalCount = countResult.totalCount;
        
        // Get paginated contacts
        const [rows] = await this.sequelize.query(
            contactQueries.GET_ALL_CONTACTS,
            {
                replacements: { 
                    userId: userId,
                    offset: offset,
                    limit: limit
                }
            }
        );

        const parsed = rows.map(row => ({
            ...row,
            phones: row.phones ? JSON.parse(row.phones) : [],
            emails: row.emails ? JSON.parse(row.emails) : [],
            addresses: row.addresses ? JSON.parse(row.addresses) : [],
            categories: row.categories ? JSON.parse(row.categories) : []
        }));

        return {
            data: parsed,
            pagination: {
                currentPage: page,
                pageSize: limit,
                totalCount: totalCount,
                totalPages: Math.ceil(totalCount / limit)
            }
        };
    }

    async getAllContactsForExport(userId){
        
        // Get paginated contacts
        const [rows] = await this.sequelize.query(
            contactQueries.GET_ALL_CONTACTS_FOR_EXPORT,
            {
                replacements: { 
                    userId: userId,
                }
            }
        );

        const parsed = rows.map(row => ({
            ...row,
            phones: row.phones ? JSON.parse(row.phones) : [],
            emails: row.emails ? JSON.parse(row.emails) : [],
            addresses: row.addresses ? JSON.parse(row.addresses) : [],
            categories: row.categories ? JSON.parse(row.categories) : []
        }));
        const transformedContacts = transformContactsForExport(parsed)
        return transformedContacts;
    }

    async getContactById(userId, contactId){
        const [rows] = await this.sequelize.query(
            contactQueries.GET_CONTACT_BY_ID,
            {
                replacements: {
                    userId: userId,
                    contactId: contactId
                }
            }
        )
        if(!rows[0]){
            throw new NotFoundException("Contact")
        }
        const parsed = {
        ...rows[0],
        phones: rows[0].phones ? JSON.parse(rows[0].phones) : [],
        emails: rows[0].emails ? JSON.parse(rows[0].emails) : [],
        addresses: rows[0].addresses ? JSON.parse(rows[0].addresses) : [],
        categories: rows[0].categories ? JSON.parse(rows[0].categories) : []
        };
        return parsed;
    }

    async updateContactById(userId, contactId,contactData){
        const transaction = await this.sequelize.transaction();
        try {
            const [result] = await this.sequelize.query(
                contactQueries.UPDATE_CONTACT_CORE,
                {
                    replacements: {
                        userId,
                        contactId,
                        firstName: contactData.firstName?? null,
                        lastName: contactData.lastName?? null,
                        company: contactData.company ?? null,
                        jobTitle: contactData.jobTitle ?? null,
                        notes: contactData.notes ?? null,
                        avatarUrl: contactData.avatarUrl ?? null,
                        isFavorite: contactData.isFavorite ?? false
                    },
                }
            )
            await transaction.commit();
            return result[0];
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async deleteContactById(contactId, userId) {
        const [rows] = await this.sequelize.query(
            contactQueries.DELETE_CONTACT_BY_ID,
            {
            replacements: {
                contactId,
                userId
            }
            }
        );
        return rows.length > 0;
    }

    async search(userId, keyword) {
        const rows = await this.sequelize.query(
            contactQueries.SEARCH,
            {
            replacements: {
                userId,
                keyword: `${keyword}%`
            },
            type: QueryTypes.SELECT
            }
        );
        return rows; 
    }
    async filterByCategory(userId, categoryId){
        const rows = await this.sequelize.query(
            contactQueries.FILTER_BY_CATEGORY,{
                replacements:{userId, categoryId},
                type:QueryTypes.SELECT
            }
        )
        return rows;
    }

}

module.exports = ContactRepository;
