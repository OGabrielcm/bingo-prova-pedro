import { useState } from "react";
import { useBingoGame } from "@/hooks/useBingoGame";
import { BingoCard } from "@/components/BingoCard";
import { QuestionModal } from "@/components/QuestionModal";
import { RoundComplete } from "@/components/RoundComplete";
import { Question } from "@/data/questions";
import { Wifi, RotateCcw, Target, Zap } from "lucide-react";

export default function Index() {
  const game = useBingoGame();
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  const correctInRound = Object.values(game.roundAnswered).filter(
    (v) => v === "correct"
  ).length;

  const handleAnswer = (correct: boolean) => {
    if (selectedQuestion) {
      game.answerQuestion(selectedQuestion.numero, correct);
      setSelectedQuestion(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
              <Wifi className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">Redes Bingo</h1>
              <p className="text-xs text-muted-foreground">Unidade I — Redes de Computadores</p>
            </div>
          </div>
          <button
            onClick={game.resetGame}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            title="Resetar jogo"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="border-b border-border/30 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-accent" />
              <span className="text-muted-foreground">
                Rodada <span className="text-foreground font-semibold">{game.currentRound}</span>/{game.totalRounds}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-warning" />
              <span className="text-muted-foreground">
                Restantes: <span className="text-foreground font-semibold">{game.questionsRemaining}</span>/{game.totalQuestions}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-success">✓ {game.totalCorrect}</span>
            <span className="text-destructive">✗ {game.totalWrong}</span>
            {game.cyclesCompleted > 0 && (
              <span className="text-accent">🔄 {game.cyclesCompleted}</span>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-4 pt-3">
        <div className="max-w-4xl mx-auto">
          <div className="h-1 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-success to-accent transition-all duration-500"
              style={{
                width: `${((game.totalQuestions - game.questionsRemaining) / game.totalQuestions) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 px-4 py-6">
        <div className="max-w-4xl mx-auto">
          {game.isRoundComplete ? (
            <RoundComplete
              currentRound={game.currentRound}
              totalRounds={game.totalRounds}
              correctInRound={correctInRound}
              isCycleComplete={game.isCycleComplete}
              onNextRound={game.nextRound}
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {game.currentRoundQuestions.map((num) => {
                const q = game.getQuestion(num);
                if (!q) return null;
                return (
                  <BingoCard
                    key={num}
                    question={q}
                    status={game.roundAnswered[num]}
                    onClick={() => setSelectedQuestion(q)}
                  />
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {selectedQuestion && (
        <QuestionModal
          question={selectedQuestion}
          onAnswer={handleAnswer}
          onClose={() => setSelectedQuestion(null)}
        />
      )}
    </div>
  );
}
