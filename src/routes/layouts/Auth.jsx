import { useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';
import Footer from '../../components/footer/Footer';
import Header from '../../components/header/Header';

const Auth = () => {
  const navigate = useNavigate();

  const { error: profileError } = useSelector(
    (state) => state.user.userProfile
  );

  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (profileError) {
      navigate('/login');
    }
  }, [profileError]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated]);

  return (
    <>
      <Header />
      <Container className='my-2'>
        <Outlet />
      </Container>
      <Footer />
    </>
  );
};

export default Auth;
