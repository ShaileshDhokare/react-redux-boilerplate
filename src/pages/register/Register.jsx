import { useState, FormEvent, ChangeEvent } from 'react';
import FormContainer from '../../components/formContainer/FormContainer';
import { Button, Col, Form, Row } from 'react-bootstrap';
import Loader from '../../components/loader/Loader';
import { Link } from 'react-router-dom';

const defaultFormFields = {
  firstname: '',
  lastname: '',
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const Register = () => {
  const [formFields, setFormFields] = useState(defaultFormFields);

  const resetFormFields = () => {
    setFormFields(defaultFormFields);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    // resetFormFields();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormFields({ ...formFields, [name]: value });
  };

  return (
    <FormContainer>
      <h1>Register</h1>
      <Form onSubmit={handleFormSubmit}>
        <Form.Group className='my-2' controlId='firstname'>
          <Form.Label>Firstname</Form.Label>
          <Form.Control
            type='text'
            name='firstname'
            placeholder='Enter firstname'
            value={formFields.firstname}
            onChange={handleChange}
          ></Form.Control>
        </Form.Group>

        <Form.Group className='my-2' controlId='lastname'>
          <Form.Label>Lastname</Form.Label>
          <Form.Control
            type='text'
            name='lastname'
            placeholder='Enter lastname'
            value={formFields.lastname}
            onChange={handleChange}
          ></Form.Control>
        </Form.Group>

        <Form.Group className='my-2' controlId='username'>
          <Form.Label>Username</Form.Label>
          <Form.Control
            type='text'
            name='username'
            placeholder='Enter username'
            value={formFields.username}
            onChange={handleChange}
          ></Form.Control>
        </Form.Group>

        <Form.Group className='my-2' controlId='email'>
          <Form.Label>Email Address</Form.Label>
          <Form.Control
            type='email'
            name='email'
            placeholder='Enter email'
            value={formFields.email}
            onChange={handleChange}
          ></Form.Control>
        </Form.Group>

        <Form.Group className='my-2' controlId='password'>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type='password'
            name='password'
            placeholder='Enter password'
            value={formFields.password}
            onChange={handleChange}
          ></Form.Control>
        </Form.Group>
        <Form.Group className='my-2' controlId='confirmPassword'>
          <Form.Label>Confirm Password</Form.Label>
          <Form.Control
            type='password'
            name='confirmPassword'
            placeholder='Confirm password'
            value={formFields.confirmPassword}
            onChange={handleChange}
          ></Form.Control>
        </Form.Group>

        <Button type='submit' variant='primary' className='mt-3'>
          Register
        </Button>

        <Loader show={false} />
      </Form>

      <Row className='py-3'>
        <Col>
          Already have an account? <Link to={`/login`}>Login</Link>
        </Col>
      </Row>
    </FormContainer>
  );
};

export default Register;
