import { Spinner } from 'react-bootstrap';
import PropTypes from 'prop-types';
import './loader.scss';

const Loader = ({ show }) => {
  return show ? (
    <div className='loader vh-100 vw-100 d-flex justify-content-center align-items-center'>
      <Spinner
        className='spinner'
        animation='border'
        role='status'
        variant='primary'
      />
    </div>
  ) : null;
};

Loader.propTypes = {
  show: PropTypes.bool.isRequired,
};
Loader.defaultProps = {
  show: true,
};

export default Loader;
