import { render, screen } from '@testing-library/react';
import App from './App';

test('renders waiting for authentication message', () => {
  render(<App />);
  const linkElement = screen.getByText(/waiting for authentication/i);
  expect(linkElement).toBeInTheDocument();
});
