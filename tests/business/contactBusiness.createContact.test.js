const ContactBusiness = require('../../src/business/contact/Contact');
const ValidationException = require('../../src/exceptions/ValidationException');


jest.mock('../../src/helpers/userActivityLogger', () => ({
    userActivityLogger: jest.fn(),
    ACTION_TYPE_CONSTANTS: {
        CREATE: 'CREATE'
    }
}));

const { userActivityLogger } = require('../../src/helpers/userActivityLogger');


describe('ContactBusiness.createContact', () => {
  let contactBusiness;
  let contactRepositoryMock;
  let categoryRepositoryMock;

  beforeEach(() => {
    contactRepositoryMock = {
      findDuplicate: jest.fn(),
      createContact: jest.fn()
    };

    categoryRepositoryMock = {
      validateCategories: jest.fn()
    };

    contactBusiness = new ContactBusiness({
      contactRepository: contactRepositoryMock,
      categoryRepository: categoryRepositoryMock,
      blobService: {},
      importJobRepository: {}
    });

    jest.clearAllMocks();
  });

  it('should create contact successfully', async () => {
    contactRepositoryMock.findDuplicate.mockResolvedValue(null);
    categoryRepositoryMock.validateCategories.mockResolvedValue([{ id: 1 }]);
    contactRepositoryMock.createContact.mockResolvedValue({ id: 100 });

    const contactData = {
      phones: [{ phoneNumber: '9999999999', isPrimary: true }],
      emails: [{ emailAddress: 'test@test.com' }],
      categoryIds: [1]
    };

    const result = await contactBusiness.createContact(1, contactData);

    expect(contactRepositoryMock.findDuplicate).toHaveBeenCalledWith(
      '9999999999',
      1
    );
    expect(categoryRepositoryMock.validateCategories).toHaveBeenCalledWith(
      [1],
      1
    );
    expect(contactRepositoryMock.createContact).toHaveBeenCalled();
    expect(userActivityLogger).toHaveBeenCalled();
    expect(result.id).toBe(100);
  });

  
  it('should throw ValidationException if duplicate primary phone exists', async () => {
    contactRepositoryMock.findDuplicate.mockResolvedValue({ id: 10 });

    const contactData = {
      phones: [{ phoneNumber: '9999999999', isPrimary: true }]
    };

    await expect(
      contactBusiness.createContact(1, contactData)
    ).rejects.toThrow(ValidationException);
  });

  it('should throw error if duplicate phone numbers are provided', async () => {
    const contactData = {
      phones: [
        { phoneNumber: '111', isPrimary: true },
        { phoneNumber: '111', isPrimary: false }
      ]
    };

    await expect(
      contactBusiness.createContact(1, contactData)
    ).rejects.toThrow('Duplicate phone numbers are not allowed');
  });


  it('should throw error if more than one primary phone is provided', async () => {
    const contactData = {
      phones: [
        { phoneNumber: '111', isPrimary: true },
        { phoneNumber: '222', isPrimary: true }
      ]
    };

    await expect(
      contactBusiness.createContact(1, contactData)
    ).rejects.toThrow('Only one phone can be marked as primary');
  });


});