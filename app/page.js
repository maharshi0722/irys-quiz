"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const QUESTIONS = [
  {
    id: 1,
    question: "What core innovation makes Irys different from traditional blockchains?",
    options: [
      "A multi-chain sharding design for high throughput",
      "Data being programmable so logic can be written directly onto data onchain",
      "A proof-of-authority consensus run by validators only",
      "A centralized data storage layer managed by the foundation",
    ],
    correct: 1,
    explanation:
      "Irys emphasizes programmable data — users can write logic onto data itself so contracts and AI agents can interact natively onchain.",
  },
  {
    id: 2,
    question:
      "Which component is described as the high-performance EVM-compatible execution layer in Irys?",
    options: ["IrysVM", "DataVM", "Publish Ledger", "Submit Ledger"],
    correct: 0,
    explanation:
      "IrysVM is the EVM-compatible execution layer designed to operate natively with onchain programmable data.",
  },
  {
    id: 3,
    question: "What is the purpose of the Submit Ledger in the Irys multi-ledger system?",
    options: [
      "To provide long-term verifiable storage for finalized data",
      "To validate data first before it is promoted for long-term storage",
      "To handle consensus between miners and stakers",
      "To store smart contract bytecode only",
    ],
    correct: 1,
    explanation:
      "Data first enters the Submit Ledger for validation; after validation it may be promoted to Publish Ledger for long-term storage.",
  },
  {
    id: 4,
    question: "How does Irys aim to prevent centralization in its hybrid consensus model?",
    options: [
      "By limiting how much power any single miner can control and requiring miners to stake resources",
      "By permitting only a fixed set of validators controlled by the foundation",
      "By using delegated proof-of-stake with large delegators",
      "By rotating miners every block via lottery",
    ],
    correct: 0,
    explanation:
      "Irys combines useful PoW and staking and requires miners to stake resources; it limits power concentration to prevent centralization.",
  },
  {
    id: 5,
    question: "Which ledger is intended for long-term, verifiable storage in Irys?",
    options: ["Submit Ledger", "Publish Ledger", "Commit Ledger", "Archive Ledger"],
    correct: 1,
    explanation:
      "Publish Ledger is used for long-term verifiable storage after data is validated on the Submit Ledger.",
  },
  {
    id: 6,
    question: "Why does Irys claim to be cheaper and faster than traditional solutions?",
    options: [
      "It uses a proprietary hardware network",
      "By combining low-cost storage with an upgraded EVM execution layer and specialized ledgers",
      "It avoids using cryptography for operations",
      "It stores data offchain entirely",
    ],
    correct: 1,
    explanation:
      "Irys pairs low-cost storage with an upgraded execution layer and a multi-ledger approach to deliver efficiency and cost savings versus older infrastructure.",
  },
  {
    id: 7,
    question:
      "What kinds of applications are explicitly called out as driving demand for high-performance onchain data?",
    options: [
      "Web2 social media apps only",
      "AI, intellectual property (IP), and consumer applications",
      "Banking and centralized exchanges",
      "Gaming exclusively",
    ],
    correct: 1,
    explanation:
      "The content calls out AI, IP, and consumer applications as key drivers for demand in high-performance onchain data.",
  },
  {
    id: 8,
    question: "Which of the following is NOT an advertised capability of smart contracts on IrysVM?",
    options: [
      "Enforcing rules on stored programmable data",
      "Running AI model inference natively on the Publish Ledger without any execution layer",
      "Managing ownership and licensing of data",
      "Interacting directly with programmable datasets",
    ],
    correct: 1,
    explanation:
      "While IrysVM allows enforcement of rules and direct interactions, running inference 'without any execution layer' contradicts the described model, which relies on IrysVM.",
  },
  {
    id: 9,
    question: "What is a benefit of composable utilities and shared structured data on Irys?",
    options: [
      "They make data immutable and unreadable",
      "They allow developers to build onchain services that leverage each other’s data to unlock new value",
      "They force all data to be public and non-licensed",
      "They eliminate the need for smart contracts",
    ],
    correct: 1,
    explanation:
      "Composable utilities and shared structured data enable developers to build services that reuse each other’s data, creating compounding value.",
  },
  {
    id: 10,
    question: "Which statement best summarizes the stated goal of Irys?",
    options: [
      "To be an exclusive data marketplace for private enterprise",
      "To unlock a network of composable utilities where data is structured, shared, and monetized, accelerating adoption",
      "To replace the web entirely with an onchain only internet",
      "To provide a non-programmable archival storage system",
    ],
    correct: 1,
    explanation:
      "Irys aims to unlock composable utilities where structured, shared, monetized data fuels services and adoption.",
  },
];

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function QuizPage() {
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10 * 60);

  useEffect(() => {
    const shuffled = shuffleArray(QUESTIONS);
    setShuffledQuestions(shuffled);
    setAnswers(Array(shuffled.length).fill(null));
  }, []);

  useEffect(() => {
    if (showResults) return;
    const t = setInterval(() => {
      setTimeLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          setShowResults(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [showResults]);

  const selectOption = (qIdx, optIdx) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[qIdx] = optIdx;
      return next;
    });
  };

  const next = () => setCurrentIndex((i) => Math.min(i + 1, shuffledQuestions.length - 1));
  const prev = () => setCurrentIndex((i) => Math.max(i - 1, 0));
  const submit = () => setShowResults(true);

  const score = answers.reduce(
    (acc, ans, i) => (ans === shuffledQuestions[i]?.correct ? acc + 1 : acc),
    0
  );

  const formatTime = (s) => {
    const mm = Math.floor(s / 60).toString().padStart(2, "0");
    const ss = (s % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
  };

  const transitionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <main
      className={`${poppins.className} min-h-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4 md:p-10`}
      style={{
        backgroundImage:
          "url('https://miro.medium.com/v2/resize:fit:1400/1*T6xkvu8nfCgHA2NgrMZ7LQ.jpeg')",
      }}
    >
      <div className="w-full max-w-3xl bg-white/90 dark:bg-slate-900/80 rounded-2xl shadow-lg p-6 md:p-10">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tight">
            Irys - Learn Hub Quiz 
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
              Time left
            </span>
            <span className="font-mono bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 px-3 py-1 rounded-md text-sm">
              {formatTime(timeLeft)}
            </span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {!showResults && shuffledQuestions.length > 0 ? (
            <motion.section
              key={currentIndex}
              variants={transitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              <div className="mb-4 flex items-center justify-between text-gray-600 dark:text-gray-300 text-sm">
                <span>
                  Question {currentIndex + 1} / {shuffledQuestions.length}
                </span>
                <span>Answered: {answers.filter((a) => a !== null).length}</span>
              </div>

              <article className="bg-gray-50 dark:bg-slate-800 p-5 rounded-xl">
                <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100 leading-snug">
                  {shuffledQuestions[currentIndex].question}
                </h2>
                <ul className="space-y-3">
                  {shuffledQuestions[currentIndex].options.map((opt, idx) => {
                    const selected = answers[currentIndex] === idx;
                    return (
                      <li key={idx}>
                        <button
                          onClick={() => selectOption(currentIndex, idx)}
                          className={`w-full text-left p-3 rounded-lg border transition-all duration-200 font-medium ${
                            selected
                              ? "border-indigo-500 ring-2 ring-indigo-200 bg-indigo-50 dark:bg-indigo-900/30"
                              : "border-gray-200 hover:border-indigo-300 dark:hover:border-indigo-600 bg-white dark:bg-slate-900"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 dark:bg-slate-700 font-semibold text-gray-700 dark:text-gray-200">
                              {String.fromCharCode(65 + idx)}
                            </div>
                            <div>{opt}</div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-3">
                  <button
                    onClick={prev}
                    className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800 transition"
                  >
                    Previous
                  </button>
                  <button
                    onClick={next}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition"
                  >
                    Next
                  </button>
                </div>
                <button
                  onClick={submit}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition"
                >
                  Submit Quiz
                </button>
              </div>

              <div className="mt-6 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
                  style={{
                    width: `${
                      (answers.filter((a) => a !== null).length / shuffledQuestions.length) * 100
                    }%`,
                  }}
                />
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="results"
              variants={transitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              <div className="text-center py-6">
                <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                  Results
                </h2>
                <p className="mt-3 text-lg text-gray-800 dark:text-gray-200">
                  You scored {score} / {shuffledQuestions.length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Percentage: {Math.round((score / shuffledQuestions.length) * 100)}%
                </p>
              </div>

              <div className="space-y-4">
                {shuffledQuestions.map((q, i) => {
                  const user = answers[i];
                  const correct = q.correct;
                  const isCorrect = user === correct;
                  return (
                    <motion.div
                      key={q.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="p-4 border rounded-lg dark:border-gray-700"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-gray-100">
                            Q{i + 1}. {q.question}
                          </div>
                          <div className="mt-2 text-sm text-gray-700 dark:text-gray-300">
                            Your answer:{" "}
                            {user === null
                              ? "—"
                              : `${String.fromCharCode(65 + user)}. ${q.options[user]}`}
                          </div>
                          <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                            Correct answer:{" "}
                            {String.fromCharCode(65 + correct)}. {q.options[correct]}
                          </div>
                        </div>
                        <div
                          className={`px-3 py-1 rounded-full font-semibold ${
                            isCorrect
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
                              : "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300"
                          }`}
                        >
                          {isCorrect ? "Correct" : "Wrong"}
                        </div>
                      </div>
                      <div className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                        Explanation: {q.explanation}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => {
                    setShowResults(false);
                    setCurrentIndex(0);
                    setTimeLeft(10 * 60);
                    const reshuffled = shuffleArray(QUESTIONS);
                    setShuffledQuestions(reshuffled);
                    setAnswers(Array(reshuffled.length).fill(null));
                  }}
                  className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
                >
                  Retake Quiz
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        <footer className="mt-6 text-xs text-gray-500 dark:text-gray-400 text-center">
          Created by Maharshi • Learn Hub
        </footer>
      </div>
    </main>
  );
}
