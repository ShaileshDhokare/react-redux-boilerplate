import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import FormContainer from '../../components/formContainer/FormContainer';
import Loader from '../../components/loader/Loader';
import { userLogin } from '../../redux/actions/auth/actions';

const Login = () => {
  const defaultFormFields = {
    username: '',
    password: '',
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    user: { isLoading },
    isAuthenticated,
  } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [navigate, isAuthenticated]);

  const onSubmit = (values) => {
    dispatch(userLogin(values));
  };

  const onError = (error) => {
    console.log('ERROR:::', error);
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: defaultFormFields,
  });

  return (
    <FormContainer>
      <Loader show={isLoading} />
      <h1>Sign In</h1>

      <Form onSubmit={handleSubmit(onSubmit, onError)}>
        <Form.Group className='my-2' controlId='email'>
          <Form.Label>Username</Form.Label>
          <Form.Control
            type='username'
            placeholder='Enter username'
            {...register('username', {
              required: 'Username is required.',
              minLength: {
                value: 6,
                message: 'Username should be at-least 6 characters.',
              },
            })}
            isInvalid={errors.username}
          ></Form.Control>
          {errors.username && (
            <Form.Text className='text-danger'>
              {errors.username.message}
            </Form.Text>
          )}
        </Form.Group>

        <Form.Group className='my-2' controlId='password'>
          <Form.Label>Password</Form.Label>
          <Form.Control
            type='password'
            placeholder='Enter password'
            {...register('password', {
              required: 'Password is required.',
              minLength: {
                value: 6,
                message: 'Password should be at-least 6 characters.',
              },
            })}
            isInvalid={errors.password}
          ></Form.Control>
          {errors.password && (
            <Form.Text className='text-danger'>
              {errors.password.message}
            </Form.Text>
          )}
        </Form.Group>

        <Button
          type='submit'
          disabled={!isValid}
          variant={isValid ? 'primary' : 'outline-primary'}
          className='mt-3'
        >
          Sign In
        </Button>
      </Form>

      <Row className='py-3'>
        <Col>
          New Customer? <Link to='/register'>Register</Link>
        </Col>
      </Row>

      <Loader show={false} />
    </FormContainer>
  );
};

export default Login;
