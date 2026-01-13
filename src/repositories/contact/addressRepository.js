const { QueryTypes } = require("sequelize");
const contactQueries = require('../../utilities/sqlQueries/contactQueries')
const NotFoundException = require('../../exceptions/NotFoundException');
const SecurityException = require("../../exceptions/SecurityException");
const addressQueries = require("../../utilities/sqlQueries/addressQueries");
class AddressRepository {
    constructor(sequelize) {
        this.sequelize = sequelize;
    }
    async addAddress(contactId, addressData, userId) {
        const transaction = await this.sequelize.transaction();

        try {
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

            const [address] = await this.sequelize.query(
            addressQueries.INSERT_ADDRESS,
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
        const transaction = await this.sequelize.transaction();

        try {
            const [address] = await this.sequelize.query(
            addressQueries.GET_ADDRESS_WITH_CONTACT,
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
                "Address does not belong to user's contact"
            );
            }

            const [updatedAddress] = await this.sequelize.query(
            addressQueries.UPDATE_ADDRESS,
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
        const transaction = await this.sequelize.transaction();

        try {
            const [address] = await this.sequelize.query(
            addressQueries.GET_ADDRESS_WITH_CONTACT,
            {
                replacements: { addressId, contactId },
                type: QueryTypes.SELECT,
                transaction
            }
            );

            if (!address) {
            throw new NotFoundException("Address");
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
                "Address does not belong to user's contact"
            );
            }

            await this.sequelize.query(
            addressQueries.DELETE_ADDRESS,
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
}

module.exports = AddressRepository;
