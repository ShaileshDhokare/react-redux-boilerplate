import ErrorMessage from '@/components/errorMessage/ErrorMessage';
import FormContainer from '@/components/formContainer/FormContainer';
import { useDispatch, useSelector } from 'react-redux';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Form, Row, Alert } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import * as Yup from 'yup';
import Loader from '../../components/loader/Loader';
import { userRegister } from '../../redux/actions/auth/authActions';

const Register = () => {
  const dispatch = useDispatch();

  const {
    user: { isLoading, error: registerError },
  } = useSelector((state) => state.auth);

  const defaultFormFields = {
    firstname: '',
    lastname: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  const onSubmit = (values) => {
    delete values.confirmPassword;
    dispatch(userRegister(values));
  };

  const onError = (error) => {
    console.log('ERROR:::', error);
  };

  const schema = Yup.object().shape({
    firstname: Yup.string().required().min(2),
    lastname: Yup.string().required().min(2),
    email: Yup.string().required().email(),
    username: Yup.string().required().min(6),
    password: Yup.string().required().min(6),
    confirmPassword: Yup.string().oneOf(
      [Yup.ref('password'), null],
      'Passwords must match'
    ),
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
        <h1>Register User</h1>
        <Alert className='p-2 my-0' variant='danger' show={!!registerError}>
          <Alert.Heading>{registerError?.message}</Alert.Heading>
          {registerError?.data && Array.isArray(registerError.data) && (
            <ul>
              {registerError.data.map(({ path, message }) => (
                <li key={path}>
                  <b>{path}: </b>
                  {message}
                </li>
              ))}
            </ul>
          )}
        </Alert>
        <Form onSubmit={handleSubmit(onSubmit, onError)}>
          <Form.Group className='my-2' controlId='firstname'>
            <Form.Label>Firstname</Form.Label>
            <Form.Control
              type='text'
              placeholder='Enter firstname'
              {...register('firstname')}
              isInvalid={errors.firstname}
            />
            <ErrorMessage error={errors.firstname} />
          </Form.Group>

          <Form.Group className='my-2' controlId='lastname'>
            <Form.Label>Lastname</Form.Label>
            <Form.Control
              type='text'
              placeholder='Enter lastname'
              {...register('lastname')}
              isInvalid={errors.lastname}
            />
            <ErrorMessage error={errors.lastname} />
          </Form.Group>

          <Form.Group className='my-2' controlId='username'>
            <Form.Label>Username</Form.Label>
            <Form.Control
              type='text'
              placeholder='Enter username'
              {...register('username')}
              isInvalid={errors.username}
            />
            <ErrorMessage error={errors.username} />
          </Form.Group>

          <Form.Group className='my-2' controlId='email'>
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type='email'
              placeholder='Enter email'
              {...register('email')}
              isInvalid={errors.email}
            />
            <ErrorMessage error={errors.email} />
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
          <Form.Group className='my-2' controlId='confirmPassword'>
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control
              type='password'
              placeholder='Confirm password'
              {...register('confirmPassword')}
              isInvalid={errors.confirmPassword}
            />
            <ErrorMessage error={errors.confirmPassword} />
          </Form.Group>

          <Button
            type='submit'
            disabled={!isValid}
            variant={isValid ? 'primary' : 'outline-primary'}
            className='mt-3'
          >
            Register
          </Button>

          <Loader show={false} />
        </Form>

        <Row className='py-3'>
          <Col>
            Already have an account? <Link to={`/login`}>Login</Link>
          </Col>
        </Row>
      </div>
    </FormContainer>
  );
};

export default Register;
