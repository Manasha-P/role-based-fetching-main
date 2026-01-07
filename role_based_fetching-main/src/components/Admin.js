import { Card } from "react-bootstrap";

function Admin() {
  return (
    <Card className="mt-3">
      <Card.Body>
        <Card.Title>🛠 Admin Dashboard</Card.Title>
        <Card.Text>
          • Manage Users <br />
          • View Reports <br />
          • Control System Settings
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Admin;
