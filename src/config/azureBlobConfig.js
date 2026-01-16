require('dotenv').config();
module.exports = {
SAS_TOKEN : process.env.SAS_TOKEN,
STORAGE_ACCOUNT_NAME : process.env.AZURE_STORAGE_ACCOUNT_NAME,
CONTAINER_NAME : process.env.CONTAINER_NAME
}