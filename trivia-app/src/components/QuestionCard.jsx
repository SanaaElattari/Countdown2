import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function QuestionCard({ question, handleAnswer }) { // component for question being displayed 
  return (
    <Card className="question-card">
      <Card.Body>
        <Card.Title>{question.category}</Card.Title>
        <Card.Text>{question.question}</Card.Text>

        <div className="answers">
          {question.answers.map((ans, index) => {
            let variant = "outline-dark";

            if (question.selectedAnswer !== null) {
              if (ans === question.correctAnswer) {
                variant = "success";
              } else if (ans === question.selectedAnswer) {
                variant = "danger";
              }
            }

            return (
              <Button
                key={index}
                variant={variant}
                className="answer-btn"
                onClick={() => handleAnswer(question.id, ans)}
                disabled={question.selectedAnswer !== null}
              >
                {ans}
              </Button>
            );
          })}
        </div>
      </Card.Body>
    </Card>
  );
}

export default QuestionCard;