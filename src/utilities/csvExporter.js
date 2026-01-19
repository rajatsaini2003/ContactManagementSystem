const { stringify } = require('csv-stringify');

/**
 * Streams CSV to a writable stream (HTTP response or file)
 * @param {Array<Object>} rows - flattened contact objects
 * @param {WritableStream} outputStream
 */
function streamContactsToCsv(rows, outputStream) {
  if (!Array.isArray(rows) || rows.length === 0) {
    outputStream.end();
    return;
  }

  // Collect headers from union of all keys (important!)
  const headersSet = new Set();
  rows.forEach(row => {
    Object.keys(row).forEach(key => headersSet.add(key));
  });

  const columns = Array.from(headersSet);

  const stringifier = stringify({
    header: true,
    columns
  });

  stringifier.pipe(outputStream);

  for (const row of rows) {
    stringifier.write(row);
  }

  stringifier.end();
}

module.exports = { streamContactsToCsv };
