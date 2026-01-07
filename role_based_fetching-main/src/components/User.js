import { Card } from "react-bootstrap";

function User() {
  return (
    <Card className="mt-3">
      <Card.Body>
        <Card.Title>👤 User Dashboard</Card.Title>
        <Card.Text>
          • View Profile <br />
          • Update Details <br />
          • View Notifications
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default User;
