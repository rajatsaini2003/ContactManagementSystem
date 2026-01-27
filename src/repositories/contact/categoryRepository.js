const { QueryTypes } = require("sequelize");
const categoryQueries = require("../../utilities/sqlQueries/categoryQueries");

class CategoryRepository{
    constructor({ sequelize }){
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
    async getCategoryById(categoryId, userId) {
        const [category] = await this.sequelize.query(
            categoryQueries.GET_CATEGORY_BY_ID,
            {
                replacements: { categoryId, userId },
                type: QueryTypes.SELECT
            }
        );
        return category || null;
    }

    async checkContactCategory(contactId, categoryId) {
        const [existing] = await this.sequelize.query(
            categoryQueries.CHECK_CONTACT_CATEGORY,
            {
                replacements: { contactId, categoryId },
                type: QueryTypes.SELECT
            }
        );
        return existing || null;
    }

    async validateCategories(categoryIds, userId) {
        const categories = await this.sequelize.query(
            categoryQueries.VALIDATE_CATEGORIES,
            {
                replacements: {
                    categoryIds: categoryIds,
                    userId
                },
                type: QueryTypes.SELECT
            }
        );
        return categories;
    }

    async insertCategory(contactId, categoryId) {
        const transaction = await this.sequelize.transaction();
        try {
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
    async removeCategory(contactId, categoryId) {
        const transaction = await this.sequelize.transaction();
        try {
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