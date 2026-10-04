import { useEffect, useState } from "react";

const lines = [
  { cmd: "whoami", out: "B M Rizwan — Associate Software Engineer" },
  { cmd: "cat stack.json", out: '["JavaScript","Python","PHP","MySQL","AI"]' },
  { cmd: "git log --oneline -1", out: "feat: building smart digital solutions 🚀" },
  { cmd: "status", out: "● Open to opportunities" },
];

export function DevTerminal() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (step >= lines.length) return;
    const cmd = lines[step]?.cmd ?? "";
    if (typed.length < cmd.length) {
      const t = setTimeout(() => setTyped(cmd.slice(0, typed.length + 1)), 55);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setStep((s) => s + 1);
      setTyped("");
    }, 650);
    return () => clearTimeout(t);
  }, [typed, step]);

  return (
    <div className="glass-card w-full overflow-hidden rounded-2xl font-mono text-xs shadow-2xl" aria-label="Developer terminal">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-destructive/80" />
        <span className="size-2.5 rounded-full bg-accent/80" />
        <span className="size-2.5 rounded-full bg-primary/80" />
        <span className="ml-3 text-muted-foreground">rizwan@dev: ~</span>
      </div>
      <div className="min-h-[9.5rem] space-y-1.5 p-4">
        {lines.slice(0, step).map((l) => (
          <div key={l.cmd}>
            <p><span className="text-primary">$</span> {l.cmd}</p>
            <p className="text-muted-foreground">{l.out}</p>
          </div>
        ))}
        {step < lines.length && (
          <p>
            <span className="text-primary">$</span> {typed}
            <span className="animate-caret text-accent">▋</span>
          </p>
        )}
      </div>
    </div>
  );
}
