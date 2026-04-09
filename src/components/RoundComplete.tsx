import { Trophy, ArrowRight, RotateCcw } from "lucide-react";

interface RoundCompleteProps {
  currentRound: number;
  totalRounds: number;
  correctInRound: number;
  isCycleComplete: boolean;
  onNextRound: () => void;
}

export function RoundComplete({
  currentRound,
  totalRounds,
  correctInRound,
  isCycleComplete,
  onNextRound,
}: RoundCompleteProps) {
  return (
    <div className="glass-card p-8 text-center space-y-4 max-w-md mx-auto">
      <Trophy className="w-12 h-12 text-warning mx-auto" />
      <h2 className="text-xl font-bold text-foreground">
        {isCycleComplete ? "🎉 Ciclo Completo!" : `Rodada ${currentRound} Completa!`}
      </h2>
      <p className="text-muted-foreground">
        Você acertou <span className="text-success font-bold">{correctInRound}</span> de 10 questões
      </p>
      {isCycleComplete && (
        <p className="text-sm text-accent">
          Todas as 50 questões foram respondidas! Iniciando novo ciclo...
        </p>
      )}
      <button
        onClick={onNextRound}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors font-medium"
      >
        {isCycleComplete ? (
          <>
            <RotateCcw className="w-4 h-4" />
            Novo Ciclo
          </>
        ) : (
          <>
            <ArrowRight className="w-4 h-4" />
            Próxima Rodada
          </>
        )}
      </button>
    </div>
  );
}
