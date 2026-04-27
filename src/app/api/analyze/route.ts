import type { AnalyzeResponse } from "@/types/analysis";
import { extractText } from "@/lib/extractText";
import { analyzeContract } from "@/lib/gemini";
import { MAX_FILE_SIZE_BYTES, MAX_TEXT_LENGTH } from "@/lib/constants";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: Request): Promise<Response> {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const pastedText = formData.get("text") as string | null;
    const fileName = (formData.get("fileName") as string) || "契約書";

    let text: string;

    if (file) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        const res: AnalyzeResponse = {
          success: false,
          error: `ファイルサイズが大きすぎます（最大10MB）。現在: ${(file.size / 1024 / 1024).toFixed(1)}MB`,
        };
        return Response.json(res, { status: 413 });
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      text = await extractText(buffer, file.name);
    } else if (pastedText && pastedText.trim().length > 0) {
      text = pastedText.trim();
    } else {
      const res: AnalyzeResponse = {
        success: false,
        error: "契約書のテキストまたはファイルを入力してください。",
      };
      return Response.json(res, { status: 400 });
    }

    if (text.length > MAX_TEXT_LENGTH) {
      text = text.slice(0, MAX_TEXT_LENGTH);
    }

    const result = await analyzeContract(text, fileName);
    const res: AnalyzeResponse = { success: true, result };
    return Response.json(res);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "予期しないエラーが発生しました。";
    const res: AnalyzeResponse = { success: false, error: message };
    return Response.json(res, { status: 500 });
  }
}
