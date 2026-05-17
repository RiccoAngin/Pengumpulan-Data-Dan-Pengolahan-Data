const XLSX = require("xlsx");

function readExcel(path) {
  const workbook = XLSX.readFile(path);

  const sheetName =
    workbook.SheetNames[0];

  const worksheet =
    workbook.Sheets[sheetName];

  const data =
    XLSX.utils.sheet_to_json(worksheet);

  return data;
}

module.exports = readExcel;