const { QueryTypes } = require("sequelize");
const phoneQueries = require('../../utilities/sqlQueries/phoneQueries')

class PhoneRepository {   
    constructor({ sequelize }) {
        this.sequelize = sequelize;
    } 
    
    async getPhoneWithContact(contactId, phoneId) {
        const [phone] = await this.sequelize.query(
            phoneQueries.GET_PHONE_WITH_CONTACT,
            {
                replacements: { phoneId, contactId },
                type: QueryTypes.SELECT
            }
        );
        return phone || null;
    }

    async checkDuplicatePhone(contactId, phoneNumber) {
        const [duplicate] = await this.sequelize.query(
            phoneQueries.FIND_DUPLICATE_PHONE,
            {
                replacements: { 
                    contactId, 
                    phoneNumber 
                },
                type: QueryTypes.SELECT
            }
        );
        return duplicate || null;
    }
    
    async addPhone(contactId, phoneData) {
        const transaction = await this.sequelize.transaction();

        try {
            // If adding as primary, unset existing primary phones
            if (phoneData.isPrimary) {
                await this.sequelize.query(
                    phoneQueries.UNSET_PRIMARY_PHONES,
                    {
                        replacements: { contactId },
                        type: QueryTypes.UPDATE,
                        transaction
                    }
                );
            }

            // Insert phone
            const [phone] = await this.sequelize.query(phoneQueries.INSERT_PHONE, {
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

    async updatePhone(phoneId, phoneData) {
        const transaction = await this.sequelize.transaction();

        try {
            // If setting as primary, unset existing primary phones
            if (phoneData.isPrimary === true) {
                // Get contactId from the phone record first
                const [phone] = await this.sequelize.query(
                    phoneQueries.GET_PHONE_WITH_CONTACT,
                    {
                        replacements: { phoneId, contactId: null },
                        type: QueryTypes.SELECT,
                        transaction
                    }
                );
                
                if (phone?.contactId){
                    await this.sequelize.query(
                        phoneQueries.UNSET_PRIMARY_PHONES,
                        {
                            replacements: { contactId: phone.contactId },
                            type: QueryTypes.UPDATE,
                            transaction
                        }
                    );
                }
            }

            // Update phone
            const [updatedPhone] = await this.sequelize.query(phoneQueries.UPDATE_PHONE, {
                replacements: {
                    phoneId: phoneId,
                    phoneType: phoneData.phoneType ?? null,
                    phoneNumber: phoneData.phoneNumber ?? null,
                    isPrimary: phoneData.isPrimary ?? null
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

    async deletePhone(phoneId) {
        const transaction = await this.sequelize.transaction();

        try {
            // Delete phone
            await this.sequelize.query(phoneQueries.DELETE_PHONE, {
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

}

module.exports = PhoneRepository;
