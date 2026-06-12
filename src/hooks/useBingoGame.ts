import { useState, useCallback, useEffect } from "react";
import { questions, Question } from "@/data/questions";

const STORAGE_KEY = `redes-bingo-state-v${questions.length}`;
const QUESTIONS_PER_ROUND = 10;
const TOTAL_ROUNDS = Math.ceil(questions.length / QUESTIONS_PER_ROUND);

interface GameState {
  answeredInCycle: number[];
  currentRoundQuestions: number[];
  currentRound: number;
  roundAnswered: Record<number, "correct" | "wrong">;
  totalCorrect: number;
  totalWrong: number;
  cyclesCompleted: number;
}

const defaultState: GameState = {
  answeredInCycle: [],
  currentRoundQuestions: [],
  currentRound: 1,
  roundAnswered: {},
  totalCorrect: 0,
  totalWrong: 0,
  cyclesCompleted: 0,
};

function loadState(): GameState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return defaultState;
}

function saveState(state: GameState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRoundQuestions(answeredInCycle: number[]): number[] {
  const allNums = questions.map((q) => q.numero);
  const available = allNums.filter((n) => !answeredInCycle.includes(n));
  return shuffle(available).slice(0, QUESTIONS_PER_ROUND);
}

export function useBingoGame() {
  const [state, setState] = useState<GameState>(() => {
    const loaded = loadState();
    if (loaded.currentRoundQuestions.length === 0) {
      const picked = pickRoundQuestions(loaded.answeredInCycle);
      return { ...loaded, currentRoundQuestions: picked };
    }
    return loaded;
  });

  useEffect(() => {
    saveState(state);
  }, [state]);

  const getQuestion = useCallback(
    (numero: number): Question | undefined =>
      questions.find((q) => q.numero === numero),
    []
  );

  const answerQuestion = useCallback(
    (numero: number, correct: boolean) => {
      setState((prev) => {
        const newRoundAnswered = {
          ...prev.roundAnswered,
          [numero]: correct ? ("correct" as const) : ("wrong" as const),
        };
        return {
          ...prev,
          roundAnswered: newRoundAnswered,
          totalCorrect: prev.totalCorrect + (correct ? 1 : 0),
          totalWrong: prev.totalWrong + (correct ? 0 : 1),
        };
      });
    },
    []
  );

  const isRoundComplete =
    Object.keys(state.roundAnswered).length === QUESTIONS_PER_ROUND;

  const nextRound = useCallback(() => {
    setState((prev) => {
      const newAnswered = [
        ...prev.answeredInCycle,
        ...prev.currentRoundQuestions,
      ];

      if (newAnswered.length >= questions.length) {
        // Cycle complete, reset
        const picked = pickRoundQuestions([]);
        return {
          ...prev,
          answeredInCycle: [],
          currentRoundQuestions: picked,
          currentRound: 1,
          roundAnswered: {},
          cyclesCompleted: prev.cyclesCompleted + 1,
        };
      }

      const picked = pickRoundQuestions(newAnswered);
      return {
        ...prev,
        answeredInCycle: newAnswered,
        currentRoundQuestions: picked,
        currentRound: prev.currentRound + 1,
        roundAnswered: {},
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    const picked = pickRoundQuestions([]);
    const newState: GameState = {
      ...defaultState,
      currentRoundQuestions: picked,
    };
    setState(newState);
  }, []);

  const questionsRemaining =
    questions.length - state.answeredInCycle.length - Object.keys(state.roundAnswered).length;

  return {
    currentRound: state.currentRound,
    totalRounds: TOTAL_ROUNDS,
    totalQuestions: questions.length,
    currentRoundQuestions: state.currentRoundQuestions,
    roundAnswered: state.roundAnswered,
    questionsRemaining: Math.max(0, questionsRemaining),
    totalCorrect: state.totalCorrect,
    totalWrong: state.totalWrong,
    cyclesCompleted: state.cyclesCompleted,
    isRoundComplete,
    isCycleComplete:
      state.answeredInCycle.length + QUESTIONS_PER_ROUND >= questions.length &&
      isRoundComplete,
    getQuestion,
    answerQuestion,
    nextRound,
    resetGame,
  };
}
