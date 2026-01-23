
const { QueryTypes } = require("sequelize");
const emailQueries = require('../../utilities/sqlQueries/emailQueries')
const contactQueries = require('../../utilities/sqlQueries/contactQueries')
const NotFoundException = require('../../exceptions/NotFoundException');
const ValidationException = require('../../exceptions/ValidationException');
const SecurityException = require("../../exceptions/SecurityException");
class EmailRepository {
    constructor(sequelize) {
        this.sequelize = sequelize;
    }
    async addEmail(contactId, emailData, userId) {
        const transaction = await this.sequelize.transaction();

        try {
            // verify contact exists and belongs to user
            const contact = await this.sequelize.query(
            contactQueries.FIND_CONTACT_BY_ID,
            {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!contact.length) {
            throw new NotFoundException("Contact");
            }

            // Check for duplicate email address
            const [duplicate] = await this.sequelize.query(
                emailQueries.FIND_DUPLICATE_EMAIL,
                {
                    replacements: { 
                        contactId, 
                        emailAddress: emailData.emailAddress 
                    },
                    type: QueryTypes.SELECT,
                    transaction
                }
            );

            if (duplicate) {
                throw new ValidationException(
                    `Email address ${emailData.emailAddress} already exists for this contact`
                );
            }

            const [email] = await this.sequelize.query(
            emailQueries.INSERT_EMAIL,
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


    async updateEmail(contactId, emailId, emailData, userId) {
        const transaction = await this.sequelize.transaction();

        try {
            const [email] = await this.sequelize.query(
            emailQueries.GET_EMAIL_WITH_CONTACT,
            {
                replacements: {
                emailId: emailId,
                contactId
                },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!email) {
            throw new NotFoundException("Email");
            }

            const contact = await this.sequelize.query(
            contactQueries.FIND_CONTACT_BY_ID,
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

            const [updatedEmail] = await this.sequelize.query(
            emailQueries.UPDATE_EMAIL,
            {
                replacements: {
                emailId: emailId,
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
        const transaction = await this.sequelize.transaction();

        try {
            const [email] = await this.sequelize.query(
            emailQueries.GET_EMAIL_WITH_CONTACT,
            {
                replacements: { emailId, contactId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!email) {
            throw new NotFoundException("Email");
            }

            const contact = await this.sequelize.query(
            contactQueries.FIND_CONTACT_BY_ID,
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

            await this.sequelize.query(
            emailQueries.DELETE_EMAIL,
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

}

module.exports = EmailRepository;
