import { useState } from "react";
import { Question } from "@/data/questions";
import { X, Eye, Check, XCircle, ArrowRight } from "lucide-react";

interface QuestionModalProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  onClose: () => void;
}

export function QuestionModal({ question, onAnswer, onClose }: QuestionModalProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const isMultipla = question.tipo === "multipla_escolha" || question.tipo === "multipla_escolha_multipla";
  const corretas = question.respostas_corretas || (question.resposta_correta ? [question.resposta_correta] : []);

  const handleSelectAlternativa = (key: string) => {
    if (selectedKey) return; // already answered
    setSelectedKey(key);
    setShowAnswer(true);
  };

  const isCorrectAnswer = selectedKey ? corretas.includes(selectedKey) : false;

  const renderConversao = () => {
    if (!question.itens) return null;
    return (
      <div className="space-y-2">
        {question.itens.map((item) => (
          <div key={item.letra} className="flex gap-2 font-mono text-sm">
            <span className="text-accent font-semibold">{item.letra})</span>
            <span className="text-foreground">
              {item.valor_decimal !== undefined
                ? item.valor_decimal
                : item.valor_binario}
            </span>
            {showAnswer && (
              <span className="text-success ml-auto">→ {String(item.resposta)}</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderMultipla = () => {
    if (!question.alternativas) return null;
    const entries = Object.entries(question.alternativas);

    return (
      <div className="space-y-2">
        {entries.map(([key, value]) => {
          const isCorrect = corretas.includes(key);
          const isSelected = selectedKey === key;
          const answered = selectedKey !== null;

          let classes = "p-3 rounded-lg text-sm border transition-all duration-300 ";
          if (!answered) {
            classes += "border-border/50 text-foreground cursor-pointer hover:border-accent/50 hover:bg-accent/5";
          } else if (isCorrect) {
            classes += "border-success/50 bg-success/10 text-success";
          } else if (isSelected && !isCorrect) {
            classes += "border-destructive/50 bg-destructive/10 text-destructive";
          } else {
            classes += "border-border/30 text-muted-foreground opacity-50";
          }

          return (
            <div
              key={key}
              onClick={() => handleSelectAlternativa(key)}
              className={classes}
            >
              <div className="flex items-center gap-2">
                <span className="font-semibold text-accent mr-1">{key})</span>
                <span className="flex-1">{value}</span>
                {answered && isCorrect && <Check className="w-4 h-4 text-success shrink-0" />}
                {answered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-destructive shrink-0" />}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono px-2 py-1 rounded-md bg-accent/10 text-accent">
              Q{question.numero}
            </span>
            <span className="text-xs text-muted-foreground">
              {question.tipo === "conversao_numerica"
                ? "Conversão Numérica"
                : question.tipo === "multipla_escolha_multipla"
                ? "Múltipla Escolha (várias respostas)"
                : "Múltipla Escolha"}
            </span>
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Enunciado */}
        <p className="text-foreground text-base leading-relaxed font-medium">
          {question.enunciado}
        </p>

        {/* Instrução para múltipla escolha */}
        {isMultipla && !selectedKey && (
          <p className="text-xs text-muted-foreground italic">Clique na alternativa que você acredita ser correta</p>
        )}

        {/* Conteúdo */}
        {question.tipo === "conversao_numerica" ? renderConversao() : renderMultipla()}

        {/* Feedback */}
        {isMultipla && selectedKey && (
          <div className={`p-3 rounded-lg border ${isCorrectAnswer ? "bg-success/10 border-success/30" : "bg-destructive/10 border-destructive/30"}`}>
            <p className={`text-sm font-medium ${isCorrectAnswer ? "text-success" : "text-destructive"}`}>
              {isCorrectAnswer ? "✅ Resposta correta!" : `❌ Resposta incorreta! A correta era: ${corretas.join(", ")}`}
            </p>
          </div>
        )}

        {/* Explicação */}
        {showAnswer && question.explicacao && (
          <div className="p-3 rounded-lg bg-muted/50 border border-border/30">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-accent">💡 Explicação:</span>{" "}
              {question.explicacao}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          {isMultipla ? (
            selectedKey ? (
              <button
                onClick={() => onAnswer(isCorrectAnswer)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors font-medium"
              >
                <ArrowRight className="w-4 h-4" />
                Continuar
              </button>
            ) : null
          ) : (
            /* Conversão: mantém o fluxo original */
            !showAnswer ? (
              <button
                onClick={() => setShowAnswer(true)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors font-medium"
              >
                <Eye className="w-4 h-4" />
                Ver Resposta
              </button>
            ) : (
              <>
                <button
                  onClick={() => onAnswer(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-success/10 border border-success/30 text-success hover:bg-success/20 transition-colors font-medium"
                >
                  <Check className="w-4 h-4" />
                  Acertei
                </button>
                <button
                  onClick={() => onAnswer(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive hover:bg-destructive/20 transition-colors font-medium"
                >
                  <XCircle className="w-4 h-4" />
                  Errei
                </button>
              </>
            )
          )}
        </div>
      </div>
    </div>
  );
}
