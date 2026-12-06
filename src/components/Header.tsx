import { Dna } from "lucide-react";
import { studyData } from "@/data/study";

const Header = () => {
  const { total, features } = studyData.dataset;

  return (
    <header className="flex h-14 flex-none items-center justify-between border-b border-border px-6">
      <div className="flex items-center gap-2.5">
        <Dna className="h-[18px] w-[18px] text-primary" strokeWidth={1.5} aria-hidden="true" />
        <h1 className="text-base font-medium text-foreground">Protein Binding Analysis</h1>
      </div>
      <span className="hidden font-mono text-xs tabular-nums text-muted-foreground sm:inline">
        {total.toLocaleString("en-US")} pairs · {features} features · 5 models
      </span>
    </header>
  );
};

export default Header;
