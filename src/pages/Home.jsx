import React from "react";
import { Container, Row, Col, Button, Form, Accordion, Carousel } from "react-bootstrap";
import BrickCard from "../components/BrickCard";
import { bricks } from "../data/bricks";

export default function Home() {
  return (
    <>
      {/* Hero Carousel Section */}
<section>
  <Carousel fade interval={3000}>
    {[1, 2, 3, 4].map((num) => (
      <Carousel.Item key={num}>
        <div
          style={{
            height: "60vh",
            backgroundImage: `url('/hero_${num}.jpg')`, // hero_1.jpg → hero_4.jpg
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="d-flex align-items-center justify-content-center text-light"
        >
          <div className="text-center">
            <h1 className="display-4 fw-bold">🧱 Tattelo Bricks</h1>
            <p className="lead">Quality bricks delivered per pallet</p>
            <Button href="#our-bricks" variant="primary" size="lg">
              Explore Bricks
            </Button>
          </div>
        </div>
      </Carousel.Item>
    ))}
  </Carousel>
</section>


      {/* Our Bricks Section */}
      <section id="our-bricks" className="py-5">
        <Container>
          <header className="text-center mb-5">
            <h2>Our Bricks</h2>
            <p className="text-muted">Choose the perfect bricks for your project</p>
          </header>
          <Row className="g-4">
            {bricks.map((brick) => (
              <Col key={brick.id} md={6} lg={3}>
                <BrickCard {...brick} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Place an Order Section with Accordion */}
      <section id="place-order" className="py-5 bg-light">
        <Container>
          <header className="text-center mb-5">
            <h2>Place an Order</h2>
            <p className="text-muted">Fill in the form below and we will contact you</p>
          </header>

          <Row className="justify-content-center">
            <Col md={8}>
              <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Order Form</Accordion.Header>
                  <Accordion.Body>
                    <Form
                      action="https://formspree.io/f/YOUR_FORM_ID"
                      method="POST"
                    >
                      <Form.Group className="mb-3" controlId="formName">
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" name="name" placeholder="Enter your name" required />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formEmail">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" name="email" placeholder="Enter your email" required />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formPhone">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control type="tel" name="phone" placeholder="Enter your phone number" />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formMessage">
                        <Form.Label>Message / Order Details</Form.Label>
                        <Form.Control
                          as="textarea"
                          name="message"
                          rows={4}
                          placeholder="Specify bricks, quantity, etc."
                          required
                        />
                      </Form.Group>

                      <Button variant="primary" type="submit">
                        Submit Order
                      </Button>
                    </Form>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
