import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from './Dashboard';

describe('Dashboard Component', () => {
  it('renders Dashboard component', () => {
    render(<Dashboard />);
    expect(screen.getByText('Hello & Welcome')).toBeInTheDocument();
    expect(screen.getByText('React Redux Boilerplate')).toBeInTheDocument();
  });
});
