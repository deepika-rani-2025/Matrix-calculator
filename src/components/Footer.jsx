import React from 'react';
import { Container, Nav } from 'react-bootstrap';
import '../styles/styling.css'


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto py-4 bg-light border-top">
      <Container className="text-center">
        <div className="text-muted">© {2025} Company, Matrix-calculator</div>
      </Container>
    </footer>
  );
};

export default Footer;
