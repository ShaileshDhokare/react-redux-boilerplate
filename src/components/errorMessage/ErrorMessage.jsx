import React from 'react';
import { Form } from 'react-bootstrap';
import PropTypes from 'prop-types';

const ErrorMessage = ({ error }) => {
  return error ? (
    <Form.Text className='text-danger'>{error.message}</Form.Text>
  ) : null;
};

ErrorMessage.propTypes = {
  show: PropTypes.shape({
    message: PropTypes.string,
  }),
};
ErrorMessage.defaultProps = {
  error: undefined,
};

export default ErrorMessage;
