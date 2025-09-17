import React from "react";
import { Container } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center">
        <small>© {new Date().getFullYear()} Tattelo Bricks. All rights reserved.</small>
        <div className="mt-2 mt-md-0">
          <a href="#" className="text-light me-3"><FaFacebook /></a>
          <a href="#" className="text-light me-3"><FaTwitter /></a>
          <a href="#" className="text-light"><FaGithub /></a>
        </div>
      </Container>
    </footer>
  );
}
