import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the ElectroStore homepage', () => {
  render(<App />);
  expect(screen.getByText(/upgrade your world/i)).toBeInTheDocument();
});
