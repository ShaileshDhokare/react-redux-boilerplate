import { Container, Card } from 'react-bootstrap';

const Dashboard = () => {
  return (
    <div className='py-5'>
      <Container className='d-flex justify-content-center'>
        <Card className='p-5 d-flex flex-column align-items-center hero-card bg-light w-75'>
          <h1 className='text-center mb-4 text-primary'>Hello & Welcome</h1>
          <h3 className='text-center mb-4'>React Boilerplate</h3>
          <p className='text-center mb-4'>
            This is a boilerplate for React Single Page Applications that covers
            all the tooling and functionalities required in production grade
            project. This covers state management with Redux, Redux Saga,
            Routing, Authentication, React Unit Tesing and e2e Testing etc.
          </p>
        </Card>
      </Container>
    </div>
  );
};

export default Dashboard;
