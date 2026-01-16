const { BlobServiceClient } = require("@azure/storage-blob");
const {STORAGE_ACCOUNT_NAME,SAS_TOKEN,CONTAINER_NAME} = require('../config/azureBlobConfig') 
const fs = require('node:fs');
const blobServiceClient = new BlobServiceClient(`https://${STORAGE_ACCOUNT_NAME}.blob.core.windows.net?${SAS_TOKEN}`);
const containerServiceClient = blobServiceClient.getContainerClient(CONTAINER_NAME);

class BlobService{
    async uploadStream(filePath, blobName, mimeType)  {
        const blockBlobClient = containerServiceClient.getBlockBlobClient(blobName);

        const stream = fs.createReadStream(filePath);
        await blockBlobClient.uploadStream(
            stream, 5*1024*1024, // BufferSize
            5, //max concurrency(parallel processing)
            {
                blobHTTPHeaders: {
                    blobContentType: mimeType
                }
            }
        )
        return blockBlobClient.url;
    };
}

module.exports = BlobService;