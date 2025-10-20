import React from "react";
import { Navbar, Container, Nav, Row, Col, Card } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#home">My React-Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#pricing">Pricing</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container>
          <h1 className="mb-4">Welcome to React-Bootstrap</h1>

          <Row xs={1} md={3} className="g-4">
            <Col>
              <Card>
                <Card.Img
                  variant="top"
                  src="https://picsum.photos/seed/1/600/300"
                  alt="random"
                />
                <Card.Body>
                  <Card.Title>Card One</Card.Title>
                  <Card.Text>
                    This is a simple example card using react-bootstrap
                    components.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card>
                <Card.Img
                  variant="top"
                  src="https://picsum.photos/seed/2/600/300"
                  alt="random"
                />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    Customize these cards to fit your application's needs.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card>
                <Card.Img
                  variant="top"
                  src="https://picsum.photos/seed/3/600/300"
                  alt="random"
                />
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    Learn more at the React and React-Bootstrap docs.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
