
function transformJson(rows){
    const contacts = [];

    for(const row of rows){
      const contact = {
        firstName: row.firstName?.trim(),
        lastName: row.lastName?.trim() || null,
        company: row.company || null,
        jobTitle: row.jobTitle || null,
        notes: row.notes || null,
        avatarUrl: null,
        isFavorite: row.isFavorite || false
      };

      const phones = [];
      let phoneCount = 1;

      while(row[`phone${phoneCount}`]){
        phones.push({
          phoneType: row.phoneType ? row.phoneType :'other',
          phoneNumber: row[`phone${phoneCount}`].trim(),
          isPrimary: phoneCount === 1
        });
        phoneCount++;
      }

      const emails = [];
      let emailCount = 1;

      while(row[`email${emailCount}`]){
        emails.push({
          emailType: row.emailType? row.emailType : 'other',
          emailAddress: row[`email${emailCount}`]
        });
        emailCount++;
      }

      const addresses = [];
      let addressCount = 1;

      while(row[`street1_${addressCount}`]){

        addresses.push({
          addressType: row.addressType ? row.addressType : 'other',
          streetAddress: row[`street1_${addressCount}`],
          streetAddress2: row[`street2_${addressCount}`] || null,
          city: row[`city_${addressCount}`],
          stateProvince: row[`state_${addressCount}`],
          country: row[`country_${addressCount}`] || 'India',
          postalCode: row[`postalCode_${addressCount}`]
        });
        addressCount++;
      }

      contacts.push({
        ...contact,
        phones,
        emails,
        addresses
      });
    }
    return contacts;
  }


module.exports = transformJson;

 