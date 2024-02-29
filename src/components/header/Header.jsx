import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { PiUserCircle } from 'react-icons/pi';
import { userLogout } from '../../redux/actions/auth/authActions';
import { FaReact } from 'react-icons/fa';

const Header = () => {
  const { data: userInfo } = useSelector((state) => state.user.userProfile);

  const dispatch = useDispatch();

  const logoutHandler = () => {
    dispatch(userLogout());
  };

  return (
    <header>
      <Navbar bg='dark' variant='dark' expand='lg' collapseOnSelect>
        <Container>
          <Link to='/'>
            <Navbar.Brand>
              <FaReact
                style={{
                  width: '40px',
                  height: '40px',
                  color: 'cyan',
                }}
              />{' '}
              React-Redux Boilerplate
            </Navbar.Brand>
          </Link>
          <Navbar.Toggle aria-controls='basic-navbar-nav' />
          <Navbar.Collapse id='basic-navbar-nav'>
            <Nav className='ms-auto'>
              {userInfo && (
                <>
                  <NavDropdown
                    title={
                      <>
                        <PiUserCircle
                          style={{
                            width: '30px',
                            height: '30px',
                          }}
                        />
                        <span>
                          {' '}
                          {userInfo.firstname} {userInfo.lastname}
                        </span>
                      </>
                    }
                    id='username'
                  >
                    <NavDropdown.Item>Profile</NavDropdown.Item>
                    <NavDropdown.Item onClick={logoutHandler}>
                      Logout
                    </NavDropdown.Item>
                  </NavDropdown>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
