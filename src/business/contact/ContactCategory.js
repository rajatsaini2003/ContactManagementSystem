const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');

class ContactAddressBusiness {
  constructor(categoryRepository) {
    this.categoryRepository = categoryRepository;
  }

  async createCategory(userId, categorysData) {
    const result = await this.categoryRepository.createCategory(
      categorysData,
      userId
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.CREATE,
      'CATEGORY',
      result.id,
      `Address created a category (categoryId=${result.id})`
    );

    return result;
  }
  async getAllCategories(userId){
    const result = await this.categoryRepository.getAllCategories(
      userId
    );
    return result;
  }

  async updateCategory(categoryId, categoryData, userId) {
    const updatedCategory = await this.categoryRepository.updateCategory(categoryId, categoryData, userId);

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'CATEGORY',
      categoryId,
      `Category updated for contact (categoryId=${categoryId})`
    );

    return updatedCategory;
  }

  async deleteCategory(categoryId, userId) {
    const result = await this.categoryRepository.deleteCategory(
      categoryId,
      userId
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'Category',
      categoryId,
      `Category Deleted by user (userId=${userId})`
    );

    return result;
  }

  async insertCategory(contactId, categoryId, userId) {
    const result = await this.categoryRepository.insertCategory(
      contactId,
      categoryId,
      userId
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.UPDATE,
      'Contact',
      contactId,
      `Category inserted in Contact (contactId = ${contactId}) by user (categoryId=${categoryId})`
    );

    return result;
  }
    async removeCategory(contactId, categoryId, userId) {
    const result = await this.categoryRepository.removeCategory(
      contactId,
      categoryId,
      userId
    );

    await userActivityLogger(
      userId,
      ACTION_TYPE_CONSTANTS.DELETE,
      'ContactCategory',
      contactId,
      `Category removed from Contact(contactId = ${contactId}) by user (categoryId=${categoryId})`
    );

    return result;
  }
}

module.exports = ContactAddressBusiness;
