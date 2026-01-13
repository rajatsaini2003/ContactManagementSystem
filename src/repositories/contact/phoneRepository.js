const { QueryTypes } = require("sequelize");
const phoneQueries = require('../../utilities/sqlQueries/phoneQueries')
const contactQueries = require('../../utilities/sqlQueries/contactQueries')
const NotFoundException = require('../../exceptions/NotFoundException');
const SecurityException = require("../../exceptions/SecurityException");
const { StatusCodes } = require("http-status-codes");
class PhoneRepository {   
    constructor(sequelize) {
        this.sequelize = sequelize;
    } 
    async addPhone(contactId, userId, phoneData) {
        const transaction = await this.sequelize.transaction();

        try {
            // Verify contact exists and belongs to user
            const contact = await this.sequelize.query(
                contactQueries.FIND_CONTACT_BY_ID,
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

    async updatePhone(contactId, phoneData, userId) {
        const transaction = await this.sequelize.transaction();

        try {
            // Verify phone exists and belongs to user's contact
            const [phone] = await this.sequelize.query(phoneQueries.GET_PHONE_WITH_CONTACT, {
                replacements: { phoneId:phoneData.phoneId , contactId},
                type: QueryTypes.SELECT,
                transaction
            });
            if (!phone ) {
                throw new NotFoundException("phone");
            }
            // Verify contact exists and belongs to user
            const contact = await this.sequelize.query(
                contactQueries.FIND_CONTACT_BY_ID,
                {
                    replacements: { contactId, userId },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );
            if (!contact || contact.length === 0) {
                throw new SecurityException("Phone Does Not Belongs to user's contact", StatusCodes.UNAUTHORIZED);
            }


            // Update phone
            const [updatedPhone] = await this.sequelize.query(phoneQueries.UPDATE_PHONE, {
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
        const transaction = await this.sequelize.transaction();

        try {
            // Verify phone exists and belongs to user's contact
            const [phone] = await this.sequelize.query(phoneQueries.GET_PHONE_WITH_CONTACT, {
                replacements: { phoneId , contactId},
                type: QueryTypes.SELECT,
                transaction
            });

            if (!phone ) {
                throw new NotFoundException('Phone not found ');
            }
            // Verify contact exists and belongs to user
            const contact = await this.sequelize.query(
                contactQueries.FIND_CONTACT_BY_ID,
                {
                    replacements: { contactId, userId },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            if (!contact || contact.length === 0) {
                throw new SecurityException("Phone Does Not Belongs to user's contact", StatusCodes.UNAUTHORIZED);
            }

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
