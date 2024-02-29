import React from 'react';
import { render, screen } from '@testing-library/react';
import FormContainer from './FormContainer';

const LoginForm = () => <h1 data-testid='form-title'>Login Form</h1>;

describe('FormContainer Component', () => {
  it('renders child component', () => {
    render(
      <FormContainer>
        <LoginForm />
      </FormContainer>
    );
    expect(screen.getByTestId('form-title')).toBeInTheDocument();
  });
});
