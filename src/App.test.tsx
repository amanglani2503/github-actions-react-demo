
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  it('should display application heading', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: 'GitHub Actions Learning Project',
      })
    ).toBeInTheDocument();
  });

  it('should render the counter component', () => {
    render(<App />);

    expect(screen.getByText('Counter: 0')).toBeInTheDocument();
  });
});
