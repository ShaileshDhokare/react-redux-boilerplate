import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from './Home';

describe('Home Component', () => {
  it('renders Home component', () => {
    render(<Home />);
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(screen.getByText('React Redux Boilerplate')).toBeInTheDocument();
  });
});
