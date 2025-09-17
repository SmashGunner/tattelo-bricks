import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Card, Button, Form, Carousel } from "react-bootstrap";
import { toast } from "react-toastify";
import { bricks } from "../data/bricks";

export default function BrickDetails() {
  const { id } = useParams();
  const brick = bricks.find((b) => b.id.toString() === id);
  const [quantity, setQuantity] = useState(1);

  if (!brick) return <p className="text-center mt-5">Brick not found.</p>;

  const handleAddToCart = () => {
    const storedCart = localStorage.getItem("cart");
    const cart = storedCart ? JSON.parse(storedCart) : [];

    const existingIndex = cart.findIndex((item) => item.id === brick.id);
    let updatedCart = [...cart];

    if (existingIndex >= 0) {
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart.push({
        id: brick.id,
        title: brick.title,
        price: brick.price,
        quantity,
        category: brick.category,
      });
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    toast.success(`${quantity} pallet(s) of ${brick.title} added to cart!`);
  };

  return (
    <Container className="py-5">
      <Card className="shadow-sm border-0 text-center mb-5">
        <Card.Img
          variant="top"
          src={brick.image}
          alt={brick.title}
          style={{ height: "300px", objectFit: "cover" }}
        />
        <Card.Body>
          {brick.icon && <div className="mb-3 text-primary">{brick.icon({ size: 40 })}</div>}
          <h2>{brick.title}</h2>
          <p>{brick.desc}</p>
          {brick.moreDesc && <p className="text-secondary">{brick.moreDesc}</p>}
          <p className="text-muted">Category: {brick.category}</p>
          <h5 className="text-success mb-3">Price: ${brick.price} / pallet</h5>

          <Form.Group className="mb-3 d-flex justify-content-center align-items-center" style={{ gap: "0.5rem" }}>
            <Form.Label className="mb-0">Quantity:</Form.Label>
            <Form.Control
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              style={{ width: "80px" }}
            />
          </Form.Group>

          <Button variant="success" onClick={handleAddToCart} className="me-2">
            Add to Cart
          </Button>
          <Button as={Link} to="/cart" variant="primary">
            Go to Cart
          </Button>
        </Card.Body>
      </Card>

      {/* Other Bricks in Stock Carousel */}
      <h3 className="mb-4 text-center">Other Bricks in Stock</h3>
      <Carousel indicators={false} interval={3000}>
        {[6, 7, 8].map((num) => (
          <Carousel.Item key={num}>
            <img
              className="d-block mx-auto"
              src={`/brick_${num}.jpg`}
              alt={`Brick ${num}`}
              style={{ height: "250px", objectFit: "cover" }}
            />
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
}
