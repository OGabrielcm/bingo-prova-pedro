import { Check, X, HelpCircle } from "lucide-react";
import { Question } from "@/data/questions";

interface BingoCardProps {
  question: Question;
  status?: "correct" | "wrong";
  onClick: () => void;
}

export function BingoCard({ question, status, onClick }: BingoCardProps) {
  const isAnswered = !!status;

  return (
    <button
      onClick={onClick}
      disabled={isAnswered}
      className={`
        glass-card p-4 flex flex-col items-center justify-center gap-2 
        transition-all duration-300 min-h-[120px] cursor-pointer
        ${isAnswered ? "opacity-80" : "hover:border-accent/50 hover:glow-accent hover:scale-[1.02]"}
        ${status === "correct" ? "!border-success/50 glow-success" : ""}
        ${status === "wrong" ? "!border-destructive/50" : ""}
      `}
    >
      <span className="text-xs font-mono text-muted-foreground">
        Q{question.numero}
      </span>

      {!isAnswered && (
        <HelpCircle className="w-6 h-6 text-accent" />
      )}
      {status === "correct" && (
        <Check className="w-6 h-6 text-success" />
      )}
      {status === "wrong" && (
        <X className="w-6 h-6 text-destructive" />
      )}

      <span className="text-xs text-muted-foreground text-center line-clamp-2">
        {question.tipo === "conversao_numerica"
          ? "Conversão"
          : question.tipo === "multipla_escolha_multipla"
          ? "Múltipla (várias)"
          : "Múltipla Escolha"}
      </span>
    </button>
  );
}
