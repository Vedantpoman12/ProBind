import { modelAccuracy, studyData } from "@/data/study";

const QUESTIONS = [
  "Which model is most accurate?",
  "What is the dataset size?",
  "What is a kinase?",
  "What is a GPCR?",
];

interface StudyOverviewProps {
  onAsk: (question: string) => void;
}

// Start screen: the study's results as a readout, plus questions the assistant answers correctly (checked against its classifier)
const StudyOverview = ({ onAsk }: StudyOverviewProps) => {
  const { total, positive, negative, features } = studyData.dataset;
  const topAccuracy = Math.max(...modelAccuracy.map((m) => m.accuracy));

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 py-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-medium text-foreground">Ask about the binding study</h2>
        <p className="max-w-xl text-[15px] leading-6 text-secondary-foreground">
          {total.toLocaleString("en-US")} compound–protein pairs described by {features} molecular features. Five
          models were trained to predict which pairs bind.
        </p>
      </div>

      <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="readout-title">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 id="readout-title" className="text-sm font-medium text-foreground">
            Test accuracy by model
          </h3>
          <span className="font-mono text-xs text-muted-foreground">n = {total.toLocaleString("en-US")}</span>
        </div>

        <ul className="flex flex-col gap-3">
          {modelAccuracy.map((m) => {
            const best = m.accuracy === topAccuracy;
            return (
              <li key={m.name} className="grid grid-cols-[148px_1fr_64px] items-center gap-4">
                <span className={best ? "text-sm text-foreground" : "text-sm text-secondary-foreground"}>{m.name}</span>
                <span className="h-1.5 rounded-full bg-raised">
                  <span
                    className={best ? "block h-full rounded-full bg-primary" : "block h-full rounded-full bg-muted-foreground/60"}
                    style={{ width: `${m.accuracy}%` }}
                  />
                </span>
                <span className="text-right font-mono text-sm tabular-nums text-foreground">{m.accuracy.toFixed(1)}%</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 border-t border-border pt-4">
          <div className="mb-2 flex justify-between font-mono text-xs tabular-nums text-muted-foreground">
            <span>{positive} bind</span>
            <span>{negative} do not bind</span>
          </div>
          <div className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
            <span className="bg-secondary-foreground/70" style={{ width: `${(positive / total) * 100}%` }} />
            <span className="flex-1 bg-raised" />
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-3">
        <span className="text-xs text-muted-foreground">Try asking</span>
        <div className="flex flex-wrap gap-2">
          {QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onAsk(q)}
              className="h-9 rounded-lg border border-border bg-card px-3 text-sm text-secondary-foreground transition-colors duration-150 hover:bg-raised hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudyOverview;
