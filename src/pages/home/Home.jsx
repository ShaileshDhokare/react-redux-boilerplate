import { Container, Card, Button } from 'react-bootstrap';

const Home = () => {
  return (
    <div className='py-5'>
      <Container className='d-flex justify-content-center'>
        <Card className='p-5 d-flex flex-column align-items-center hero-card bg-light w-75'>
          <h1 className='text-center mb-4'>React Redux Boilerplate</h1>
          <p className='text-center mb-4'>
            This is a boilerplate for React Single Page Applications that covers
            all the tooling and functionalities required in production grade
            project. This covers state management with Redux, Redux Saga,
            Routing, Authentication, React Unit Tesing and e2e Testing etc.
          </p>
          <div className='d-flex'>
            <Button variant='primary' href='/login' className='me-3'>
              Sign In
            </Button>
            <Button variant='secondary' href='/register'>
              Register
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default Home;
