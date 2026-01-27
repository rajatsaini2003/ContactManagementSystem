const { QueryTypes } = require("sequelize");
const addressQueries = require("../../utilities/sqlQueries/addressQueries");

class AddressRepository {
    constructor({ sequelize }) {
        this.sequelize = sequelize;
    }
    
    async getAddressWithContact(contactId, addressId) {
        const [address] = await this.sequelize.query(
            addressQueries.GET_ADDRESS_WITH_CONTACT,
            {
                replacements: { addressId, contactId },
                type: QueryTypes.SELECT
            }
        );
        return address || null;
    }

    async addAddress(contactId, addressData) {
        const transaction = await this.sequelize.transaction();

        try {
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


    async updateAddress(addressId, addressData) {
        const transaction = await this.sequelize.transaction();

        try {
            const [updatedAddress] = await this.sequelize.query(
                addressQueries.UPDATE_ADDRESS,
                {
                    replacements: {
                        addressId: addressId,
                        addressType: addressData.addressType ?? null,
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


    async deleteAddress(addressId) {
        const transaction = await this.sequelize.transaction();

        try {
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
