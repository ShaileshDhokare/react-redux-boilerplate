import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Form, Row, Alert } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import * as Yup from 'yup';
import FormContainer from '../../components/formContainer/FormContainer';
import Loader from '../../components/loader/Loader';
import { userLogin } from '../../redux/actions/auth/authActions';
import ErrorMessage from '../../components/errorMessage/ErrorMessage';

const Login = () => {
  const dispatch = useDispatch();

  const {
    user: { isLoading, error: loginError },
  } = useSelector((state) => state.auth);

  const defaultFormFields = {
    username: '',
    password: '',
  };

  const onSubmit = (values) => {
    dispatch(userLogin(values));
  };

  const onError = (error) => {
    console.log('ERROR:::', error);
  };

  const schema = Yup.object().shape({
    username: Yup.string().required().min(6),
    password: Yup.string().required().min(6),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: defaultFormFields,
    resolver: yupResolver(schema),
  });

  return (
    <FormContainer>
      <div>
        <Loader show={isLoading} />
        <h1>User Sign In</h1>
        <Alert className='p-2 my-0' variant='danger' show={!!loginError}>
          {loginError?.message}
        </Alert>
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Form.Group className='my-2' controlId='email'>
            <Form.Label>Username</Form.Label>
            <Form.Control
              type='username'
              placeholder='Enter username'
              {...register('username')}
              isInvalid={errors.username}
            />
            <ErrorMessage error={errors.username} />
          </Form.Group>

          <Form.Group className='my-2' controlId='password'>
            <Form.Label>Password</Form.Label>
            <Form.Control
              type='password'
              placeholder='Enter password'
              {...register('password')}
              isInvalid={errors.password}
            />
            <ErrorMessage error={errors.password} />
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
      </div>
    </FormContainer>
  );
};

export default Login;
