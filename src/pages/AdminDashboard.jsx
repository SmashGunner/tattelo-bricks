import React from "react";
import { Container, Table } from "react-bootstrap";
import { bricks } from "../data/bricks";

export default function AdminDashboard() {
  return (
    <Container className="py-5">
      <h2 className="mb-4">Admin Dashboard</h2>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Brick Name</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {bricks.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.desc}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}
