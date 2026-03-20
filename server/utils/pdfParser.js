const fs = require("fs");
const pdfParse = require("pdf-parse");

async function parsePDF(filePath) {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text || "";
  } catch (error) {
    console.error("PDF Parse Error:", error);
    return "";
  }
}

module.exports = parsePDF;