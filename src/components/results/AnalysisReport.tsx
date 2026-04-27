import type { AnalysisResult } from "@/types/analysis";
import SummaryBanner from "./SummaryBanner";
import CategorySection from "./CategorySection";

export default function AnalysisReport({ result }: { result: AnalysisResult }) {
  return (
    <div className="space-y-5">
      <SummaryBanner result={result} />
      {result.categories.map((category) => (
        <CategorySection key={category.categoryKey} category={category} />
      ))}
    </div>
  );
}
