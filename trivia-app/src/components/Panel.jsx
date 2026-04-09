import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function Panel({ amount, setAmount, fetchQuestions, loading }) { //component for intro/set quesitions
  return (
    <div className="panel">
      <Form.Group className="mb-3">
        <Form.Label>Number of Questions</Form.Label>
        <Form.Control
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </Form.Group>

      <Button onClick={fetchQuestions} disabled={loading}>
        {loading ? "Loading..." : "Get Questions"}
      </Button>
    </div>
  );
}

export default Panel;