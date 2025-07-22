import { render, screen } from '@testing-library/react';
import App from './App';

test('renders with custom greeting prop', () => {
  render(<App greeting="Welcome Home!" />);
  expect(screen.getByText('Welcome Home!')).toBeInTheDocument();
});

test('handles null greeting prop', () => {
  render(<App greeting={null} />);
  expect(screen.getByText('Count: 0')).toBeInTheDocument();
})

test('renders hello message', () => {
  render(<App />);
  const headingElement = screen.getByText(/Hello, Vite \+ React!/i);
  expect(headingElement).toBeInTheDocument();
});
