import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function BrickCard({ id, title, desc, icon: Icon, image, price, category, moreDesc }) {
  const [quantity, setQuantity] = useState(1);

  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  const handleAddToCart = () => {
    const existingIndex = cart.findIndex((item) => item.id === id);
    let updatedCart = [...cart];

    if (existingIndex >= 0) {
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart.push({ id, title, price, quantity, category });
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    toast.success(`${quantity} pallet(s) of ${title} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className="shadow-sm border-0 h-100" style={{ borderRadius: "1rem" }}>
        <Card.Img
          variant="top"
          src={image}
          alt={title}
          style={{
            borderTopLeftRadius: "1rem",
            borderTopRightRadius: "1rem",
            height: "250px",   // Increased height from 180px → 250px
            objectFit: "cover",
          }}
        />
        <Card.Body className="d-flex flex-column align-items-center">
          {Icon && <div className="mb-2 text-primary"><Icon size={40} /></div>}
          <h5 className="card-title">{title}</h5>
          <p className="text-muted mb-1">Category: {category}</p>
          <p className="card-text flex-grow-1">{desc}</p>
          {moreDesc && <p className="text-secondary small">{moreDesc}</p>}
          <h6 className="text-success mb-2">Price: ${price} / pallet</h6>

          <Form.Group className="mb-2 d-flex align-items-center" style={{ gap: "0.5rem" }}>
            <Form.Label className="mb-0">Quantity:</Form.Label>
            <Form.Control
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              style={{ width: "70px" }}
            />
          </Form.Group>

          <Button variant="success" className="w-100 mb-2" onClick={handleAddToCart}>
            Add to Cart
          </Button>

          <Button as={Link} to={`/brick/${id}`} variant="primary" className="w-100">
            View More
          </Button>
        </Card.Body>
      </Card>
    </motion.div>
  );
}
