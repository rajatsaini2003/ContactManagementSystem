const { QueryTypes } = require("sequelize");
const categoryQueries = require("../../utilities/sqlQueries/categoryQueries");
const NotFoundException = require("../../exceptions/NotFoundException");
const contactQueries = require("../../utilities/sqlQueries/contactQueries");

class CategoryRepository{
    constructor(sequelize){
        this.sequelize = sequelize;
    }
    async createCategory(categoryData, userId){
        const [result] = await this.sequelize.query(
            categoryQueries.CREATE_CATEGORY,
            {
                replacements:{
                    userId:userId,
                    name:categoryData.name,
                    color: categoryData.color ?? null,
                    description: categoryData.description ?? null
                },
                type: QueryTypes.SELECT
            }
        )
        return result;
    }
    async getAllCategories(userId){
        const result = await this.sequelize.query(
            categoryQueries.GET_ALL_CATEGORIES,
            {
                replacements:{
                    userId
                },
                type: QueryTypes.SELECT
            }
        )
        return result;
    }
    async updateCategory(categoryId, categoryData, userId){
        const [result] = await this.sequelize.query(
            categoryQueries.UPDATE_CATEGORY,
            {
                replacements:{
                    categoryId,
                    userId:userId,
                    name:categoryData.name ?? null,
                    color: categoryData.color ?? null,
                    description: categoryData.description ?? null
                },
                type: QueryTypes.SELECT
            }
        )
        return result;
    }
    async deleteCategory(categoryId, userId){
        await this.sequelize.query(
            categoryQueries.DELETE_CATEGORY,
            {
                replacements: { categoryId, userId },
                type: QueryTypes.DELETE
            }
        );
    }
    async insertCategory(contactId, categoryId, userId) {
        const transaction = await this.sequelize.transaction();
        try {
            // 1 Verify contact exists AND belongs to user
            const contacts = await this.sequelize.query(
                contactQueries.FIND_CONTACT_BY_ID,
                {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
                }
            );
    
            if (!contacts.length) {
                throw new NotFoundException("contact");
            }

            // 2 Verify category exists AND belongs to user
            const categories = await this.sequelize.query(
                categoryQueries.GET_CATEGORY_BY_ID,
                {
                replacements: { categoryId, userId },
                type: QueryTypes.SELECT,
                transaction
                }
            );
    
            if (!categories.length) {
                throw new NotFoundException("category");
            }
    
            // 3 Prevent duplicate mapping
            const existing = await this.sequelize.query(
                categoryQueries.CHECK_CONTACT_CATEGORY,
                {
                replacements: { contactId, categoryId },
                type: QueryTypes.SELECT,
                transaction
                }
            );
    
            if (existing.length) {
                await transaction.commit();
                return { contactId, categoryId, message: "Category already assigned to contact" };
            }
    
            // 4 Insert category mapping
            await this.sequelize.query(
                categoryQueries.INSERT_CATEGORY,
                {
                replacements: { contactId, categoryId },
                type: QueryTypes.INSERT, 
                transaction
                }
            );
            await transaction.commit();
            return { contactId, categoryId, message: "Category assigned successfully" };
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }
    async removeCategory(contactId, categoryId, userId) {
        const transaction = await this.sequelize.transaction();
        try {
            // 1 Verify if user's contact exists
            const contacts = await this.sequelize.query(
                contactQueries.FIND_CONTACT_BY_ID,
                {
                replacements: { contactId, userId },
                type: QueryTypes.SELECT,
                transaction
                }
            );

            if (!contacts.length) {
                throw new NotFoundException("Contact not found");
            }

            // 2 Remove category mapping
            await this.sequelize.query(
                categoryQueries.REMOVE_CATEGORY,
                {
                replacements: { contactId, categoryId },
                type: QueryTypes.DELETE,
                transaction
                }
            );
            await transaction.commit();
            return { removed: true };
        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

}

module.exports = CategoryRepository;