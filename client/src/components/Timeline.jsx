import { Check } from "lucide-react";
import { JOURNEY, STATUS, timeAgo } from "../constants.js";

// Horizontal step tracker: Applied → … → Paid
export function StepTracker({ status }) {
  if (status === "rejected") return null;
  const current = JOURNEY.indexOf(status);

  return (
    <div className="flex items-center">
      {JOURNEY.map((step, i) => {
        const done = i <= current;
        return (
          <div key={step} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition ${
                  done ? "bg-mint text-white" : "border border-stone-200 bg-white text-stone-400"
                } ${i === current ? "ring-4 ring-mint/20" : ""}`}
              >
                {done ? <Check size={13} strokeWidth={3} /> : i + 1}
              </div>
              <span className={`hidden text-[11px] sm:block ${done ? "font-semibold text-ink" : "text-stone-400"}`}>
                {step === "submitted" ? "Submitted" : STATUS[step].label}
              </span>
            </div>
            {i < JOURNEY.length - 1 && (
              <div className={`mx-1 h-0.5 flex-1 rounded sm:mb-5 ${i < current ? "bg-mint" : "bg-stone-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// Vertical history with notes and times
export function HistoryList({ history = [] }) {
  return (
    <ol className="space-y-3">
      {[...history].reverse().map((h, i) => (
        <li key={i} className="flex gap-3 text-sm">
          <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-mint" : "bg-stone-300"}`} />
          <div>
            <p className={i === 0 ? "font-medium" : "text-stone-500"}>{h.note || STATUS[h.status]?.label}</p>
            <p className="text-xs text-stone-400">{timeAgo(h.at)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
