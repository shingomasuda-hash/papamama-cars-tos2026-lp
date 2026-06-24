// src/app/page.tsx
import { DesignSection } from "@/components/DesignSection";
import { designSections } from "@/config/designSections";

export default function Page() {
  return (
    <main className="design-page">
      {/* スクリーンリーダー向け。視覚的には非表示。 */}
      <h1 className="sr-only">
        PAPAMAMA CARS TOKYO OUTDOOR SHOW 2026 相談予約・塗装体験予約
      </h1>

      <div className="design-wrapper">
        {designSections.map((meta, i) => (
          <DesignSection key={meta.id} meta={meta} eager={i === 0} />
        ))}
      </div>
    </main>
  );
}
