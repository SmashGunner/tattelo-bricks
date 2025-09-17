import React, { useState, useEffect } from "react";
import { Container, Table, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";

export default function Cart() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  // Update localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const handleQuantityChange = (id, quantity) => {
    if (quantity < 1) return;
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );
    setCart(updatedCart);
    toast.info("Quantity updated!");
  };

  const handleRemove = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    toast.warn("Item removed from cart!");
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0)
    return (
      <Container className="py-5 text-center">
        <h2>Your Cart is Empty</h2>
        <p>Add some bricks to get started!</p>
      </Container>
    );

  return (
    <Container className="py-5">
      <h2 className="mb-4">Your Cart</h2>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Brick</th>
            <th>Category</th>
            <th>Price / Pallet</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td>
                <img
                  src={`/brick_${item.id}.jpg`}
                  alt={item.title}
                  style={{ width: "60px", marginRight: "10px" }}
                />
                {item.title}
              </td>
              <td>{item.category}</td>
              <td>${item.price}</td>
              <td>
                <Form.Control
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) =>
                    handleQuantityChange(item.id, parseInt(e.target.value) || 1)
                  }
                  style={{ width: "70px" }}
                />
              </td>
              <td>${item.price * item.quantity}</td>
              <td>
                <Button variant="danger" size="sm" onClick={() => handleRemove(item.id)}>
                  Remove
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <h4 className="text-end">Total: ${total}</h4>
      <Button variant="success" className="mt-3 w-100">
        Proceed to Order
      </Button>
    </Container>
  );
}
