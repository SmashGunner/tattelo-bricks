import React from "react";
import { Link } from "react-router-dom";
import { Navbar as BsNavbar, Nav, Container } from "react-bootstrap";
import { FaTools } from "react-icons/fa";

export default function AdminNavbar() {
  return (
    <BsNavbar bg="secondary" variant="dark" expand="lg" sticky="top">
      <Container>
        <BsNavbar.Brand as={Link} to="/admin/dashboard">
          <FaTools className="me-2" /> Admin Panel
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="admin-navbar" />
        <BsNavbar.Collapse id="admin-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/admin/dashboard">Dashboard</Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
