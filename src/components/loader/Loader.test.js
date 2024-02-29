import React from 'react';
import { render, screen } from '@testing-library/react';
import Loader from './Loader';

jest.mock('react-bootstrap', () => ({
  Spinner: jest.fn(() => <div data-testid='spinner'>Mocked Spinner</div>),
}));

describe('Loader Component', () => {
  it('renders loader when show is true', () => {
    render(<Loader show={true} />);
    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  it('does not render loader when show is false', () => {
    render(<Loader show={false} />);
    expect(screen.queryByTestId('spinner')).not.toBeInTheDocument();
  });
});
