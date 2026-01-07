import { useEffect, useState } from "react";
import { Card, Spinner, Container } from "react-bootstrap";

import Student from "./Student";
import Admin from "./Admin";
import User from "./User";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const mockProfile = {
        name: "Hema K",
        email: "hema@example.com",
        role: "Student" // Change role to Admin / User to test
      };

      setProfile(mockProfile);
      setLoading(false);
    }, 1500);
  }, []);

  const renderDashboard = (role) => {
    switch (role) {
      case "Student":
        return <Student/>;
      case "Admin":
        return <Admin />;
      default:
        return <User />;
    }
  };

  return (
    <Container className="mt-5">
      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>{profile.name}</Card.Title>
              <Card.Text>
                <strong>Email:</strong> {profile.email} <br />
                <strong>Role:</strong> {profile.role}
              </Card.Text>
            </Card.Body>
          </Card>

          {renderDashboard(profile.role)}
        </>
      )}
    </Container>
  );
}

export default Profile;
