import "bootstrap/dist/css/bootstrap.min.css";
import { Button } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import logo from "../../images/logo/logo.png";
import "./navbar.css";

// NavBar component provides navigation links and a connect wallet button.
function NavBar() {
  return (
    <Navbar expand="lg" className="py-3">
      <Container>
        {/* Navbar Brand with logo */}
        <Navbar.Brand as={Link} to="/" className="me-lg-5">
          <img className="logo" src={logo} alt="logo" />
        </Navbar.Brand>
        {/* Navbar Toggle for responsive design */}
        <Navbar.Toggle aria-controls="navbarScroll" />
        {/* Navbar Collapse for navigation links */}
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: "100px" }}
            navbarScroll
          >
            <Nav.Link as={Link} to="/properties">Marketplace</Nav.Link>
            <Nav.Link as={Link} to="/about" className="px-lg-3">
              About Us
            </Nav.Link>
            <Nav.Link as={Link} to="/developers">Developers</Nav.Link>
            <Nav.Link as={Link} to="/notes" className="px-lg-3">
              Notes
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
        {/* Right section with heart icon and connect wallet button */}
        <div className="d-flex align-items-center order">
          <span className="line d-lg-inline-block d-none"></span>
          <i className="fa-regular fa-heart"></i>
          <Button
            variant="primary"
            className="btn-primary d-none d-lg-inline-block"
          >
            Connect Wallet
          </Button>
        </div>
      </Container>
    </Navbar>
  );
}

export default NavBar;