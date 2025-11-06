import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {useNavigate} from 'react-router';

const Menu = () => { 
  let navigate = useNavigate();
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand onClick = {() =>navigate('/')}>OriginalWord</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick = {() =>navigate('/')}>Home</Nav.Link>
            <Nav.Link onClick = {() =>navigate('/carpart')}>carpart</Nav.Link>
            <Nav.Link onClick = {() =>navigate('customer')}>customer</Nav.Link>
            <Nav.Link onClick = {() =>navigate('/inventory')}>inventory</Nav.Link>
            <Nav.Link onClick = {() =>navigate('/order')}>inventory</Nav.Link>
             <Nav.Link onClick = {() =>navigate('/supplier')}>inventory</Nav.Link>
            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
              <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
              <NavDropdown.Item href="#action/3.2">
                Another action
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated Link
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Menu;