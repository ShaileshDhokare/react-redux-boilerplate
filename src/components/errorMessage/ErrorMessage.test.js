import { render } from '@testing-library/react';
import React from 'react';
import ErrorMessage from './ErrorMessage.jsx';

describe('ErrorMessage Component', () => {
  it('renders nothing when error prop is not provided', () => {
    const { container } = render(<ErrorMessage />);
    expect(container.firstChild).toBeNull();
  });

  it('renders error message when error prop is provided', () => {
    const error = { message: 'Something went wrong' };
    const { getByText } = render(<ErrorMessage error={error} />);
    expect(getByText(error.message)).toBeInTheDocument();
  });

  it('does not render anything when error prop is provided but is falsy', () => {
    const { container } = render(<ErrorMessage error={null} />);
    expect(container.firstChild).toBeNull();
  });
});
