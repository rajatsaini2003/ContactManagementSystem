
const { QueryTypes } = require("sequelize");
const emailQueries = require('../../utilities/sqlQueries/emailQueries')

class EmailRepository {
    constructor({ sequelize }) {
        this.sequelize = sequelize;
    }
    
    async getEmailWithContact(contactId, emailId) {
        const [email] = await this.sequelize.query(
            emailQueries.GET_EMAIL_WITH_CONTACT,
            {
                replacements: { emailId, contactId },
                type: QueryTypes.SELECT
            }
        );
        return email || null;
    }

    async checkDuplicateEmail(contactId, emailAddress) {
        const [duplicate] = await this.sequelize.query(
            emailQueries.FIND_DUPLICATE_EMAIL,
            {
                replacements: { 
                    contactId, 
                    emailAddress 
                },
                type: QueryTypes.SELECT
            }
        );
        return duplicate || null;
    }
    
    async addEmail(contactId, emailData) {
        const transaction = await this.sequelize.transaction();

        try {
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


    async updateEmail(emailId, emailData) {
        const transaction = await this.sequelize.transaction();

        try {
            const [updatedEmail] = await this.sequelize.query(
                emailQueries.UPDATE_EMAIL,
                {
                    replacements: {
                        emailId: emailId,
                        emailType: emailData.emailType ?? null,
                        emailAddress: emailData.emailAddress ?? null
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


    async deleteEmail(emailId) {
        const transaction = await this.sequelize.transaction();

        try {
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
