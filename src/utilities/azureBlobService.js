const { BlobServiceClient } = require("@azure/storage-blob");
const fs = require("node:fs");
const logger = require("../logger");

const {
  STORAGE_ACCOUNT_NAME,
  SAS_TOKEN,
  IMAGE_CONTAINER_NAME,
  ERRORS_CSV_CONTAINER_NAME,
  IMPORTS_CSV_CONTAINER_NAME
} = require("../config/azureBlobConfig");

const blobServiceClient = new BlobServiceClient(
  `https://${STORAGE_ACCOUNT_NAME}.blob.core.windows.net?${SAS_TOKEN}`
);

const imageContainerClient =
  blobServiceClient.getContainerClient(IMAGE_CONTAINER_NAME);

const errorsCSVContainerClient =
  blobServiceClient.getContainerClient(ERRORS_CSV_CONTAINER_NAME);

const importsCSVContainerClient =
  blobServiceClient.getContainerClient(IMPORTS_CSV_CONTAINER_NAME);

class BlobService {

  getContainerClient(containerName) {
    switch (containerName) {
      case IMAGE_CONTAINER_NAME:
        return imageContainerClient;
      case ERRORS_CSV_CONTAINER_NAME:
        return errorsCSVContainerClient;
      case IMPORTS_CSV_CONTAINER_NAME:
        return importsCSVContainerClient;
      default:
        throw new Error(`Unknown container: ${containerName}`);
    }
  }

  getBlobPathFromUrl(blobUrl, containerName) {
    const url = new URL(blobUrl);
    return decodeURIComponent(
      url.pathname.replace(`/${containerName}/`, "")
    );
  }

  async uploadFromFile(containerName, filePath, blobName, contentType) {
    try {
      const containerClient = this.getContainerClient(containerName);
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      const stream = fs.createReadStream(filePath);

      await blockBlobClient.uploadStream(
        stream,
        5 * 1024 * 1024, // 5 MB buffer
        5,               // concurrency
        {
          blobHTTPHeaders: { blobContentType: contentType }
        }
      );

      return blockBlobClient.url;
    } catch (err) {
      logger.error("Blob upload (file) failed", {
        containerName,
        blobName,
        error: err.message
      });
      throw err;
    }
  }

  async uploadFromBuffer(containerName, buffer, blobName, contentType) {
    try {
      const containerClient = this.getContainerClient(containerName);
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      await blockBlobClient.uploadData(buffer, {
        blobHTTPHeaders: { blobContentType: contentType }
      });

      return blockBlobClient.url;
    } catch (err) {
      logger.error("Blob upload (buffer) failed", {
        containerName,
        blobName,
        error: err.message
      });
      throw err;
    }
  }

  async downloadToBuffer(containerName, blobUrl) {
    try {
      const containerClient = this.getContainerClient(containerName);
      const blobPath = this.getBlobPathFromUrl(blobUrl, containerName);

      const blobClient = containerClient.getBlobClient(blobPath);
      const response = await blobClient.download();

      const chunks = [];
      for await (const chunk of response.readableStreamBody) {
        chunks.push(chunk);
      }

      return Buffer.concat(chunks);
    } catch (err) {
      logger.error("Blob download failed", {
        containerName,
        blobUrl,
        error: err.message
      });
      throw err;
    }
  }

  async deleteBlob(containerName, blobUrl) {
    if (!blobUrl) return;

    try {
      const containerClient = this.getContainerClient(containerName);
      const blobPath = this.getBlobPathFromUrl(blobUrl, containerName);

      const blobClient = containerClient.getBlobClient(blobPath);
      await blobClient.deleteIfExists();
    } catch (err) {
      logger.error("Blob delete failed", {
        containerName,
        blobUrl,
        error: err.message
      });
      throw err;
    }
  }

  async blobExists(containerName, blobUrl) {
    if (!blobUrl) return false;

    try {
      const containerClient = this.getContainerClient(containerName);
      const blobPath = this.getBlobPathFromUrl(blobUrl, containerName);

      const blobClient = containerClient.getBlobClient(blobPath);
      return await blobClient.exists();
    } catch (err) {
      logger.warn("Blob existence check failed", {
        containerName,
        blobUrl
      }, err);
      return false;
    }
  }


  uploadImage(filePath, blobName, mimeType) {
    return this.uploadFromFile(
      IMAGE_CONTAINER_NAME,
      filePath,
      blobName,
      mimeType
    );
  }

  uploadImportCSV(filePath, blobName) {
    return this.uploadFromFile(
      IMPORTS_CSV_CONTAINER_NAME,
      filePath,
      blobName,
      "text/csv"
    );
  }

  uploadErrorCSV(buffer, blobName) {
    return this.uploadFromBuffer(
      ERRORS_CSV_CONTAINER_NAME,
      buffer,
      blobName,
      "text/csv"
    );
  }

  downloadImportCSV(blobUrl) {
    return this.downloadToBuffer(
      IMPORTS_CSV_CONTAINER_NAME,
      blobUrl
    );
  }

  downloadErrorCSV(blobUrl) {
    return this.downloadToBuffer(
      ERRORS_CSV_CONTAINER_NAME,
      blobUrl
    );
  }

  deleteImportCSV(blobUrl) {
    return this.deleteBlob(
      IMPORTS_CSV_CONTAINER_NAME,
      blobUrl
    );
  }

  deleteErrorCSV(blobUrl) {
    return this.deleteBlob(
      ERRORS_CSV_CONTAINER_NAME,
      blobUrl
    );
  }

  importCSVExists(blobUrl) {
    return this.blobExists(
      IMPORTS_CSV_CONTAINER_NAME,
      blobUrl
    );
  }

  errorCSVExists(blobUrl) {
    return this.blobExists(
      ERRORS_CSV_CONTAINER_NAME,
      blobUrl
    );
  }
}

module.exports = BlobService;
