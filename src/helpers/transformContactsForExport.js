function transformContactsForExport(
    contacts,
    phonesLimit= 5,
    emailsLimit= 5,
    addressesLimit= 3
) {
  return contacts.map(contact => {
    const row = {
      firstName: contact.firstName,
      lastName: contact.lastName,
      company: contact.company || '',
      jobTitle: contact.jobTitle || '',
      notes: contact.notes || '',
      isFavorite: contact.isFavorite,
      avatarUrl: contact.avatarUrl || '',
      categories: contact.categories?.map(c => c.name).join(' | ') || ''
    };

    // Phones
    contact.phones?.slice(0, phonesLimit).forEach((p, i) => {
      row[`phone${i + 1}`] = p.phoneNumber;
    });

    // Emails
    contact.emails?.slice(0, emailsLimit).forEach((e, i) => {
      row[`email${i + 1}`] = e.emailAddress;
    });

    // Addresses
    contact.addresses?.slice(0, addressesLimit).forEach((a, i) => {
      const idx = i + 1;
      row[`street1_${idx}`] = a.streetAddress || '';
      row[`street2_${idx}`] = a.streetAddress2 || '';
      row[`city_${idx}`] = a.city || '';
      row[`state_${idx}`] = a.stateProvince || '';
      row[`postalCode_${idx}`] = a.postalCode || '';
      row[`country_${idx}`] = a.country || '';
    });

    return row;
  });
}
module.exports = transformContactsForExport;