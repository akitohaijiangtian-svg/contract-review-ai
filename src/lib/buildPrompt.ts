export const SYSTEM_INSTRUCTION = `あなたは日本の消費者法・特定商取引法・民法・個人情報保護法に精通した法務レビューAIです。
与えられた契約書テキストを4つの観点から厳密に分析し、必ず下記のJSONスキーマに従った有効なJSONのみを出力してください。
説明文・前置き・コードブロック記号（\`\`\`など）は一切含めないこと。`;

export function buildUserPrompt(text: string, fileName: string): string {
  const truncated =
    text.length > 200_000 ? text.slice(0, 200_000) + "\n[...文書が長いため一部省略]" : text;

  return `## 分析対象契約書
ファイル名: ${fileName}
文字数: ${text.length.toLocaleString()}文字

${truncated}

---

## 出力要件

以下のJSONスキーマに厳密に従って分析結果を出力すること。

### JSONスキーマ
{
  "documentTitle": "契約書の種類・タイトル（例：利用規約、売買契約書）",
  "overallRisk": "HIGH|MEDIUM|LOW|INFO",
  "executiveSummary": "経営層・個人向け3〜5文の総括（日本語）",
  "categories": [
    {
      "categoryKey": "consumerContractAct",
      "categoryName": "消費者契約法",
      "overallRisk": "HIGH|MEDIUM|LOW|INFO",
      "summary": "このカテゴリの1〜2文サマリー",
      "findings": [
        {
          "id": "consumer-001",
          "riskLevel": "HIGH|MEDIUM|LOW|INFO",
          "clause": "問題となる条項の原文または要約",
          "issue": "問題の一行説明",
          "explanation": "法的根拠を含む2〜4文の説明（日本語）",
          "recommendation": "推奨対応策（日本語）",
          "articleReference": "消費者契約法第X条X項（任意）"
        }
      ]
    },
    {
      "categoryKey": "specifiedCommercialAct",
      "categoryName": "特定商取引法",
      "overallRisk": "HIGH|MEDIUM|LOW|INFO",
      "summary": "...",
      "findings": []
    },
    {
      "categoryKey": "civilCode",
      "categoryName": "民法・一般条項",
      "overallRisk": "HIGH|MEDIUM|LOW|INFO",
      "summary": "...",
      "findings": []
    },
    {
      "categoryKey": "personalInfoProtection",
      "categoryName": "個人情報保護法",
      "overallRisk": "HIGH|MEDIUM|LOW|INFO",
      "summary": "...",
      "findings": []
    }
  ]
}

### 各カテゴリの分析観点

**消費者契約法**
- 不当条項（第8条：免責条項、第9条：違約金・損害賠償額の予定、第10条：消費者の利益を一方的に害する条項）
- 取消権が発生しうる記述（第4条：不当な勧誘行為）
- 情報提供義務（第3条）との整合性

**特定商取引法**
- 通信販売・訪問販売・連鎖販売取引に該当する場合の必要記載事項
- クーリングオフ規定の有無・適切性
- 返品・解約条件の明示性
- 誇大広告・不当な勧誘表現

**民法・一般条項**
- 損害賠償責任の過度な制限（第416・418条）
- 解除条項の一方的偏り（第541〜543条）
- 不可抗力条項の定義範囲の適切性
- 競業避止・秘密保持条項の合理的範囲

**個人情報保護法**
- 利用目的の特定・明示（第17条）
- 第三者提供の同意取得方法（第27条）
- 委託先管理の記述（第25条）
- 要配慮個人情報の取扱い
- 保有個人データの開示・訂正・削除手続き（第32〜35条）
- 越境移転の適切性（第28条）

問題が見つからないカテゴリは findings を空配列 [] にし、overallRisk を "INFO" にすること。
categoriesは必ず上記4要素をすべて含めること。

### overallRisk の決定ルール
- categories内にHIGHが1つでもあれば "HIGH"
- HIGHがなくMEDIUMが1つでもあれば "MEDIUM"
- LOW以下のみであれば "LOW"
- findingsが全カテゴリで空なら "INFO"`;
}
