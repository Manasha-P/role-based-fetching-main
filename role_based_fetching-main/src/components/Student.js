import { Card } from "react-bootstrap";

function Student() {
  return (
    <Card className="mt-3">
      <Card.Body>
        <Card.Title>🎓 Student Dashboard</Card.Title>
        <Card.Text>
          • View Courses <br />
          • Track Progress <br />
          • Submit Assignments
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Student;
