const {
  userActivityLogger,
  ACTION_TYPE_CONSTANTS
} = require('../../helpers/userActivityLogger');
const NotFoundException = require('../../exceptions/NotFoundException');

class ContactAddressBusiness {
  constructor({ categoryRepository, contactRepository }) {
    this.categoryRepository = categoryRepository;
    this.contactRepository = contactRepository;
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
    // Verify contact exists and belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new NotFoundException('Contact');
    }

    // Verify category exists and belongs to user
    const category = await this.categoryRepository.getCategoryById(categoryId, userId);
    if (!category) {
      throw new NotFoundException('Category');
    }

    // Check if category is already assigned
    const existing = await this.categoryRepository.checkContactCategory(contactId, categoryId);
    if (existing) {
      return { contactId, categoryId, message: "Category already assigned to contact" };
    }

    const result = await this.categoryRepository.insertCategory(
      contactId,
      categoryId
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
    // Verify contact exists and belongs to user
    const contact = await this.contactRepository.getContactById(userId, contactId);
    if (!contact) {
      throw new NotFoundException('Contact');
    }

    const result = await this.categoryRepository.removeCategory(
      contactId,
      categoryId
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
