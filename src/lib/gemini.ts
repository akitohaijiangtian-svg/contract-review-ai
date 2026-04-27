import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AnalysisResult, GeminiResponsePayload } from "@/types/analysis";
import { SYSTEM_INSTRUCTION, buildUserPrompt } from "./buildPrompt";
import { CATEGORY_NAMES, CATEGORY_ORDER } from "./constants";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-pro",
  systemInstruction: SYSTEM_INSTRUCTION,
  generationConfig: {
    responseMimeType: "application/json",
    temperature: 0.1,
    maxOutputTokens: 8192,
  },
});

export async function analyzeContract(
  text: string,
  fileName: string
): Promise<AnalysisResult> {
  const userPrompt = buildUserPrompt(text, fileName);
  const result = await model.generateContent(userPrompt);
  const responseText = result.response.text();

  let payload: GeminiResponsePayload;
  try {
    // responseMimeType: "application/json" でも前後に余分なテキストが付く場合があるため
    // JSON 部分だけを抽出してからパースする
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : responseText;
    payload = JSON.parse(jsonStr);
  } catch {
    console.error("Gemini raw response:", responseText.slice(0, 500));
    throw new Error("AIからの応答を解析できませんでした。もう一度お試しください。");
  }

  // Ensure all 4 categories are present in the correct order
  const categoryMap = new Map(
    payload.categories.map((c) => [c.categoryKey, c])
  );
  const orderedCategories = CATEGORY_ORDER.map((key) => {
    const cat = categoryMap.get(key);
    if (cat) return cat;
    return {
      categoryKey: key,
      categoryName: CATEGORY_NAMES[key],
      overallRisk: "INFO" as const,
      findings: [],
      summary: "分析対象の条項が見つかりませんでした。",
    };
  });

  return {
    analyzedAt: new Date().toISOString(),
    documentTitle: payload.documentTitle || "契約書",
    overallRisk: payload.overallRisk || "INFO",
    executiveSummary: payload.executiveSummary || "",
    categories: orderedCategories,
    rawTextLength: text.length,
  };
}
