import "./App.css";
import { useState } from "react";
import QuestionCard from "./components/QuestionCard";
import Panel from "./components/Panel";

function App() {
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(5);

  const decodeHTML = (text) => {  // decode
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "text/html");
    return doc.documentElement.textContent;
  };

  const shuffleAnswers = (correct, incorrect) => { // shuffel the answers 
    const allAnswers = [...incorrect, correct];
    for (let i = allAnswers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allAnswers[i], allAnswers[j]] = [allAnswers[j], allAnswers[i]];
    }
    return allAnswers;
  };

  const fetchQuestions = async () => {  // get questions async 
    if (amount < 1) {
      setError("Please enter at least 1 question.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://opentdb.com/api.php?amount=${amount}&type=multiple`
      );
      const data = await response.json();

      if (!data.results || data.results.length === 0) {
        setError("No questions were returned.");
        setQuestions([]);
        return;
      }

      const formattedQuestions = data.results.map((q, index) => ({
        id: index,
        category: decodeHTML(q.category),
        question: decodeHTML(q.question),
        correctAnswer: decodeHTML(q.correct_answer),
        answers: shuffleAnswers(
          decodeHTML(q.correct_answer),
          q.incorrect_answers.map((ans) => decodeHTML(ans))
        ),
        selectedAnswer: null,
      }));

      setQuestions(formattedQuestions);
    } catch (error) {
      setError("Failed to fetch questions. Please try again.");
      setQuestions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (questionId, selected) => {  // handle the answer 
    setQuestions((prevQuestions) =>
      prevQuestions.map((q) =>
        q.id === questionId && q.selectedAnswer === null
          ? { ...q, selectedAnswer: selected }
          : q
      )
    );
  };

  const score = questions.filter(
    (q) => q.selectedAnswer === q.correctAnswer
  ).length;

  const allAnswered =
    questions.length > 0 &&
    questions.every((q) => q.selectedAnswer !== null);

  return (
    <div className="App">
      <h1>Trivia App</h1>

      <Panel
        amount={amount}
        setAmount={setAmount}
        fetchQuestions={fetchQuestions}
        loading={loading}
      />

      {error && <p className="error">{error}</p>}

      {questions.length > 0 && (
        <p>
          <strong>Score:</strong> {score} / {questions.length}
        </p>
      )}

      {questions.map((q) => (
        <QuestionCard key={q.id} question={q} handleAnswer={handleAnswer} />
      ))}

      {allAnswered && (
        <p>
          <strong>All questions answered!</strong>
        </p>
      )}
    </div>
  );
}

export default App;