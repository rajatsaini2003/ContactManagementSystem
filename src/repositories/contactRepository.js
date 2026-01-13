const { getSequelizeInstance } = require("../database/databaseConnection");
const sequelize = getSequelizeInstance();
const { QueryTypes } = require("sequelize");
const {contactQueries, userQueries} = require('../utilities/sqlQueries')
const NotFoundException = require('../exceptions/NotFoundException');
const SecurityException = require("../exceptions/SecurityException");
const statusCode = require('../utilities/statusCodes.json');
class ContactRepository {
    async createContact(userId, contactData) {
        const transaction = await sequelize.transaction();
        try {

            // 1 Create contact
            const [result] = await sequelize.query(
            contactQueries.insertContact,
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
            // 2 Phones
            let contactPhonesRes=[]
            if (contactData.phones?.length) {
                for (const phone of contactData.phones) {
                    const [result] =await sequelize.query(
                    contactQueries.insertPhone,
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
            const contactEmailRes = [];
            // 3 Emails
            if (contactData.emails?.length) {
                for (const email of contactData.emails) {
                    const [result] = await sequelize.query(
                        contactQueries.insertEmail,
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
                const [result] = await sequelize.query(
                contactQueries.insertAddress,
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

            // 5 Categories
            let contactCategoryRes = []
            if (contactData.categoryIds?.length) {
            for (const categoryId of contactData.categoryIds) {
                const [result] =await sequelize.query(
                contactQueries.insertCategory,
                {
                    replacements: {
                    contactId,
                    categoryId
                    },
                    type:QueryTypes.INSERT,
                    transaction
                }
                );
                contactCategoryRes.push(result[0])
            }
            }

           // 6 Audit log
            await sequelize.query(
            userQueries.insertUserActivityLog,
            {
                replacements: {
                userId,
                actionType: 'create',
                entityType: 'contact',
                entityId: contactId
                },
                type:QueryTypes.INSERT,
                transaction
            }
            );
            await transaction.commit();
            return {
                ...contactRes,
                phones:contactPhonesRes,
                emails:contactEmailRes,
                addresses: contactAddressRes,
                categories: contactCategoryRes,
            };
        } catch(error){
            await transaction.rollback();
            throw error;
        }
    }

    async getAllContacts(userId, page, limit){
        const offset = (page - 1) * limit;
        
        // Get total count
        const [countResult] = await sequelize.query(
            contactQueries.getContactsCount,
            {
                replacements: { userId },
                type: QueryTypes.SELECT
            }
        );
        const totalCount = countResult.totalCount;
        
        // Get paginated contacts
        const [rows] = await sequelize.query(
            contactQueries.getAllContacts,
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

    async getContactById(userId, contactId){
        const [rows] = await sequelize.query(
            contactQueries.getContactById,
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
        const transaction = await sequelize.transaction();
        try {
            const [result] = await sequelize.query(
                contactQueries.updateContactcore,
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
            await sequelize.query(
                userQueries.insertUserActivityLog,
                {
                    replacements: {
                        userId,
                        actionType: 'update',
                        entityType: 'contact',
                        entityId: contactId
                    },
                    transaction
                }
            );
            await transaction.commit();
            return result[0];
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
    
    async addPhone(contactId, userId, phoneData) {
        const transaction = await sequelize.transaction();

        try {
            // Verify contact exists and belongs to user
            const contact = await sequelize.query(
                contactQueries.findContactById,
                {
                    replacements: { contactId, userId },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            if (!contact || contact.length === 0) {
                throw new NotFoundException('Contact not found or unauthorized');
            }

            // Insert phone
            const [phone] = await sequelize.query(contactQueries.insertPhone, {
                replacements: {
                    contactId,
                    phoneType: phoneData.phoneType,
                    phoneNumber: phoneData.phoneNumber,
                    isPrimary: phoneData.isPrimary || false
                },
                type: QueryTypes.SELECT,
                transaction
            });
            await transaction.commit();
            return phone;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async updatePhone(contactId, phoneData, userId) {
        const transaction = await sequelize.transaction();

        try {
            // Verify phone exists and belongs to user's contact
            const [phone] = await sequelize.query(contactQueries.getPhoneWithContact, {
                replacements: { phoneId:phoneData.phoneId , contactId},
                type: QueryTypes.SELECT,
                transaction
            });
            if (!phone ) {
                throw new NotFoundException("phone");
            }
            // Verify contact exists and belongs to user
            const contact = await sequelize.query(
                contactQueries.findContactById,
                {
                    replacements: { contactId, userId },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );
            console.log(phone, contact)
            if (!contact || contact.length === 0) {
                throw new SecurityException("Phone Does Not Belongs to user's contact", statusCode.clientError.UNAUTHORIZED);
            }


            // Update phone
            const [updatedPhone] = await sequelize.query(contactQueries.updatePhone, {
                replacements: {
                    phoneId:phoneData.phoneId,
                    phoneType: phoneData.phoneType?? null,
                    phoneNumber: phoneData.phoneNumber?? null,
                    isPrimary: phoneData.isPrimary || false
                },
                type: QueryTypes.UPDATE,
                transaction
            });

            await transaction.commit();
            return updatedPhone;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async deletePhone(contactId, phoneId, userId) {
        const transaction = await sequelize.transaction();

        try {
            // Verify phone exists and belongs to user's contact
            const [phone] = await sequelize.query(contactQueries.getPhoneWithContact, {
                replacements: { phoneId , contactId},
                type: QueryTypes.SELECT,
                transaction
            });

            if (!phone ) {
                throw new NotFoundException('Phone not found ');
            }
            // Verify contact exists and belongs to user
            const contact = await sequelize.query(
                contactQueries.findContactById,
                {
                    replacements: { contactId, userId },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            if (!contact || contact.length === 0) {
                throw new SecurityException("Phone Does Not Belongs to user's contact", statusCode.clientError.UNAUTHORIZED);
            }

            // Delete phone
            await sequelize.query(contactQueries.deletePhone, {
                replacements: { phoneId },
                type: QueryTypes.DELETE,
                transaction
            });

            await transaction.commit();
            return true;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    // =====================
    // EMAIL METHODS
    // =====================

    async addEmail(contactId, emailData, userId) {
        const transaction = await sequelize.transaction();

        try {
            // verify contact exists and belongs to user
            const contact = await sequelize.query(
            contactQueries.findContactById,
            {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!contact.length) {
            throw new NotFoundException("Contact");
            }

            const [email] = await sequelize.query(
            contactQueries.insertEmail,
            {
                replacements: {
                contactId,
                emailType: emailData.emailType,
                emailAddress: emailData.emailAddress
                },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            await transaction.commit();
            return email;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }


    async updateEmail(contactId, emailData, userId) {
        const transaction = await sequelize.transaction();

        try {
            const [email] = await sequelize.query(
            contactQueries.getEmailWithContact,
            {
                replacements: {
                emailId: emailData.emailId,
                contactId
                },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!email) {
            throw new NotFoundException("Email");
            }

            const contact = await sequelize.query(
            contactQueries.findContactById,
            {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!contact.length) {
            throw new SecurityException(
                "Email does not belong to user's contact"
            );
            }

            const [updatedEmail] = await sequelize.query(
            contactQueries.updateEmail,
            {
                replacements: {
                emailId: emailData.emailId?? null,
                emailType: emailData.emailType?? null,
                emailAddress: emailData.emailAddress?? null
                },
                type: QueryTypes.UPDATE,
                transaction
            }
            );

            await transaction.commit();
            return updatedEmail;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }


    async deleteEmail(contactId, emailId, userId) {
        const transaction = await sequelize.transaction();

        try {
            const [email] = await sequelize.query(
            contactQueries.getEmailWithContact,
            {
                replacements: { emailId, contactId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!email) {
            throw new NotFoundException("Email");
            }

            const contact = await sequelize.query(
            contactQueries.findContactById,
            {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!contact.length) {
            throw new SecurityException(
                "Email does not belong to user's contact"
            );
            }

            await sequelize.query(
            contactQueries.deleteEmail,
            {
                replacements: { emailId },
                type: QueryTypes.DELETE,
                transaction
            }
            );

            await transaction.commit();
            return true;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }


    // =====================
    // ADDRESS METHODS
    // =====================

    async addAddress(contactId, addressData, userId) {
        const transaction = await sequelize.transaction();

        try {
            const contact = await sequelize.query(
            contactQueries.findContactById,
            {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!contact.length) {
            throw new NotFoundException("Contact");
            }

            const [address] = await sequelize.query(
            contactQueries.insertAddress,
            {
                replacements: {
                contactId,
                addressType: addressData.addressType,
                streetAddress: addressData.streetAddress ?? null,
                streetAddress2: addressData.streetAddress2 ?? null,
                city: addressData.city ?? null,
                stateProvince: addressData.stateProvince ?? null,
                postalCode: addressData.postalCode ?? null,
                country: addressData.country ?? null
                },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            await transaction.commit();
            return address;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }


    async updateAddress(contactId, addressData, userId) {
        const transaction = await sequelize.transaction();

        try {
            const [address] = await sequelize.query(
            contactQueries.getAddressWithContact,
            {
                replacements: {
                addressId: addressData.addressId,
                contactId
                },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!address) {
            throw new NotFoundException("Address");
            }

            const contact = await sequelize.query(
            contactQueries.findContactById,
            {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!contact.length) {
            throw new SecurityException(
                "Address does not belong to user's contact"
            );
            }

            const [updatedAddress] = await sequelize.query(
            contactQueries.updateAddress,
            {
                replacements: {
                addressId: addressData.addressId,
                addressType: addressData.addressType??null,
                streetAddress: addressData.streetAddress ?? null,
                streetAddress2: addressData.streetAddress2 ?? null,
                city: addressData.city ?? null,
                stateProvince: addressData.stateProvince ?? null,
                postalCode: addressData.postalCode ?? null,
                country: addressData.country ?? null
                },
                type: QueryTypes.UPDATE,
                transaction
            }
            );

            await transaction.commit();
            return updatedAddress;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }


    async deleteAddress(contactId, addressId, userId) {
        const transaction = await sequelize.transaction();

        try {
            const [address] = await sequelize.query(
            contactQueries.getAddressWithContact,
            {
                replacements: { addressId, contactId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!address) {
            throw new NotFoundException("Address");
            }

            const contact = await sequelize.query(
            contactQueries.findContactById,
            {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!contact.length) {
            throw new SecurityException(
                "Address does not belong to user's contact"
            );
            }

            await sequelize.query(
            contactQueries.deleteAddress,
            {
                replacements: { addressId },
                type: QueryTypes.DELETE,
                transaction
            }
            );

            await transaction.commit();
            return true;
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }


    async deleteContactById(contactId, userId) {
        const [rows] = await sequelize.query(
            contactQueries.deleteContactById,
            {
            replacements: {
                contactId,
                userId
            },
            type: QueryTypes.DELETE
            }
        );
        console.log(rows)
        return rows?.[0] || null;
    }

}

module.exports = ContactRepository;
