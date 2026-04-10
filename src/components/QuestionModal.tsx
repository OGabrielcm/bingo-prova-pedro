import { useState } from "react";
import { Question } from "@/data/questions";
import { X, Eye, Check, XCircle, ArrowRight, CheckSquare } from "lucide-react";

interface QuestionModalProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  onClose: () => void;
}

export function QuestionModal({ question, onAnswer, onClose }: QuestionModalProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState(false);

  const isMultipla = question.tipo === "multipla_escolha" || question.tipo === "multipla_escolha_multipla";
  const isMultiplaVarias = question.tipo === "multipla_escolha_multipla";
  const corretas = question.respostas_corretas || (question.resposta_correta ? [question.resposta_correta] : []);

  // Single-answer multiple choice
  const handleSelectSingle = (key: string) => {
    if (selectedKey) return;
    setSelectedKey(key);
    setShowAnswer(true);
  };

  // Multi-answer: toggle selection
  const handleToggleMulti = (key: string) => {
    if (confirmed) return;
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  // Multi-answer: confirm
  const handleConfirmMulti = () => {
    setConfirmed(true);
    setShowAnswer(true);
  };

  const isCorrectSingle = selectedKey ? corretas.includes(selectedKey) : false;
  const isCorrectMulti = confirmed
    ? corretas.length === selectedKeys.length && corretas.every((c) => selectedKeys.includes(c))
    : false;

  const renderConversao = () => {
    if (!question.itens) return null;
    return (
      <div className="space-y-2">
        {question.itens.map((item) => (
          <div key={item.letra} className="flex gap-2 font-mono text-sm">
            <span className="text-accent font-semibold">{item.letra})</span>
            <span className="text-foreground">
              {item.valor_decimal !== undefined ? item.valor_decimal : item.valor_binario}
            </span>
            {showAnswer && (
              <span className="text-success ml-auto">→ {String(item.resposta)}</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderMultiplaSingle = () => {
    if (!question.alternativas) return null;
    const entries = Object.entries(question.alternativas);
    const answered = selectedKey !== null;

    return (
      <div className="space-y-2">
        {entries.map(([key, value]) => {
          const isCorrect = corretas.includes(key);
          const isSelected = selectedKey === key;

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
            <div key={key} onClick={() => handleSelectSingle(key)} className={classes}>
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

  const renderMultiplaVarias = () => {
    if (!question.alternativas) return null;
    const entries = Object.entries(question.alternativas);

    return (
      <div className="space-y-2">
        {entries.map(([key, value]) => {
          const isCorrect = corretas.includes(key);
          const isSelected = selectedKeys.includes(key);

          let classes = "p-3 rounded-lg text-sm border transition-all duration-300 ";
          if (!confirmed) {
            classes += isSelected
              ? "border-accent/70 bg-accent/15 text-foreground cursor-pointer"
              : "border-border/50 text-foreground cursor-pointer hover:border-accent/50 hover:bg-accent/5";
          } else if (isCorrect && isSelected) {
            classes += "border-success/50 bg-success/10 text-success";
          } else if (isCorrect && !isSelected) {
            classes += "border-success/50 bg-success/10 text-success";
          } else if (!isCorrect && isSelected) {
            classes += "border-destructive/50 bg-destructive/10 text-destructive";
          } else {
            classes += "border-border/30 text-muted-foreground opacity-50";
          }

          return (
            <div key={key} onClick={() => handleToggleMulti(key)} className={classes}>
              <div className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded border shrink-0 flex items-center justify-center transition-colors ${
                  isSelected && !confirmed ? "border-accent bg-accent text-accent-foreground" :
                  confirmed && isCorrect ? "border-success bg-success text-success-foreground" :
                  confirmed && isSelected && !isCorrect ? "border-destructive bg-destructive text-destructive-foreground" :
                  "border-border/50"
                }`}>
                  {(isSelected || (confirmed && isCorrect)) && <Check className="w-3 h-3" />}
                </div>
                <span className="font-semibold text-accent mr-1">{key})</span>
                <span className="flex-1">{value}</span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderContent = () => {
    if (question.tipo === "conversao_numerica") return renderConversao();
    if (isMultiplaVarias) return renderMultiplaVarias();
    return renderMultiplaSingle();
  };

  // Feedback message
  const showFeedback = isMultipla && (isMultiplaVarias ? confirmed : selectedKey !== null);
  const isCorrectFinal = isMultiplaVarias ? isCorrectMulti : isCorrectSingle;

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
                : isMultiplaVarias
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

        {/* Instrução */}
        {isMultipla && !showFeedback && (
          <p className="text-xs text-muted-foreground italic">
            {isMultiplaVarias
              ? "Selecione todas as alternativas corretas e clique em Confirmar"
              : "Clique na alternativa que você acredita ser correta"}
          </p>
        )}

        {/* Conteúdo */}
        {renderContent()}

        {/* Feedback */}
        {showFeedback && (
          <div className={`p-3 rounded-lg border ${isCorrectFinal ? "bg-success/10 border-success/30" : "bg-destructive/10 border-destructive/30"}`}>
            <p className={`text-sm font-medium ${isCorrectFinal ? "text-success" : "text-destructive"}`}>
              {isCorrectFinal ? "✅ Resposta correta!" : `❌ Resposta incorreta! A(s) correta(s): ${corretas.join(", ")}`}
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
          {isMultiplaVarias ? (
            !confirmed ? (
              <button
                onClick={handleConfirmMulti}
                disabled={selectedKeys.length === 0}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors font-medium disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <CheckSquare className="w-4 h-4" />
                Confirmar ({selectedKeys.length} selecionada{selectedKeys.length !== 1 ? "s" : ""})
              </button>
            ) : (
              <button
                onClick={() => onAnswer(isCorrectMulti)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors font-medium"
              >
                <ArrowRight className="w-4 h-4" />
                Continuar
              </button>
            )
          ) : isMultipla ? (
            selectedKey ? (
              <button
                onClick={() => onAnswer(isCorrectSingle)}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors font-medium"
              >
                <ArrowRight className="w-4 h-4" />
                Continuar
              </button>
            ) : null
          ) : (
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
