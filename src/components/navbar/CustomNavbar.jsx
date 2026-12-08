//bootstrap imports
import Container from 'react-bootstrap/Container';
import Dropdown from 'react-bootstrap/Dropdown';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import { Link, useLocation } from 'react-router-dom';
import useWindowDimensions from '../../hooks/WindowDimensions';

//logos
import githubIcon from '../../assets/github.svg';
import gitlabIcon from '../../assets/gitlab.svg';
import linkedinIcon from '../../assets/linkedin.svg';

const trafficBadgeUrl = import.meta.env.VITE_TRAFFIC_TRACKER_LINK

const socialLinks = [
  { label: 'Traffic', href: import.meta.env.VITE_SELF_REPO_LINK, icon: trafficBadgeUrl },
  { label: 'GitHub', href: import.meta.env.VITE_GITHUB_LINK, icon: githubIcon },
  { label: 'Gitlab', href: import.meta.env.VITE_GITLAB_LINK, icon: gitlabIcon },
  { label: 'LinkedIn', href: import.meta.env.VITE_LINKEDIN_LINK, icon: linkedinIcon },
];

export default function CustomNavbar() {
  const PathAsNavbarBrand = useLocation().pathname;
  const width = useWindowDimensions().width;

  const CalculateDynamically = () => {
    // 1 rem 16px taking average width of letters so ~8
    const limit = Math.floor(((width / 3) - (8 * PathAsNavbarBrand.length)) / 8);
    if (PathAsNavbarBrand.length < limit) {
      return PathAsNavbarBrand;
    }
    return PathAsNavbarBrand.substring(0, limit).concat("...");
  }

  return (
    <>
      <Navbar className='navbar' data-bs-theme="dark" sticky='top'>
        <Container fluid className="px-2">
          <Navbar.Brand as={Link} to="/" className="d-none d-md-inline-flex">
            {CalculateDynamically()}
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to='/'>Home</Nav.Link>
            <Nav.Link as={Link} to='/projects'
            // className="d-none d-md-inline-flex"
            >Projects</Nav.Link>
            {/* <Nav.Link as={Link} to='/interests'>Interests</Nav.Link> */}
            <Nav.Link href={`mailto:${import.meta.env.VITE_MAIL_CONTACT}`}>Contact me</Nav.Link>
          </Nav>
          <div className="navbar_icon_links d-none d-md-inline-flex">
            {socialLinks.map(({ label, href, icon }) => (
              <Navbar.Brand key={label} href={href}>
                {label === 'Traffic'
                  ? <img src={icon} alt={label} />
                  : (
                    <img
                      src={icon}
                      width="30"
                      height="30"
                      className="d-inline-block align-top"
                      alt={label}
                    />
                  )}
              </Navbar.Brand>
            ))}
          </div>
          <Dropdown className="socials-dropdown d-md-none" align="end">
            <Dropdown.Toggle
              variant="link"
              className="socials-dropdown-toggle p-0 border-0 text-reset"
              aria-label="Social links"
            >
            </Dropdown.Toggle>
            <Dropdown.Menu className="socials-dropdown-menu">
              {socialLinks.map(({ label, href, icon }) => (
                <Dropdown.Item key={label} href={href}>
                  <img src={icon} alt={label} height={label === 'Traffic' ? 24 : 20} />
                  {
                    label === 'Traffic'
                      ?
                      ""
                      :
                      <span>{label}</span>
                  }
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
        </Container>
      </Navbar >
    </>
  );
}
