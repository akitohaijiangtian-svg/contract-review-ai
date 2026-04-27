import { MIN_EXTRACTED_LENGTH } from "./constants";

function normalizeText(text: string): string {
  return text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
}

async function extractFromPDF(buffer: Buffer): Promise<string> {
  const { PDFParse } = await import("pdf-parse");
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  return normalizeText(result.text);
}

async function extractFromDOCX(buffer: Buffer): Promise<string> {
  const mammoth = await import("mammoth");
  const result = await mammoth.extractRawText({ buffer });
  return normalizeText(result.value);
}

export async function extractText(
  buffer: Buffer,
  filename: string
): Promise<string> {
  const lower = filename.toLowerCase();

  let text: string;
  if (lower.endsWith(".pdf")) {
    text = await extractFromPDF(buffer);
  } else if (lower.endsWith(".docx")) {
    text = await extractFromDOCX(buffer);
  } else {
    text = normalizeText(buffer.toString("utf-8"));
  }

  if (text.length < MIN_EXTRACTED_LENGTH) {
    throw new Error(
      "テキストの抽出に失敗しました。スキャンPDFや画像ベースのファイルは対応していません。テキストを直接貼り付けてください。"
    );
  }

  return text;
}
