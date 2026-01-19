const csv = require('csv-parser')
const fs = require('node:fs')
const csvParser = async (file) => {
   return new Promise((resolve, reject) => {
    const result = [];
    fs.createReadStream(file.path)
        .pipe(csv())
        .on('data', (data) => result.push(data))
        .on('end', () => resolve(result))
        .on('error', (err) => reject(err));
   })
}
module.exports = csvParser