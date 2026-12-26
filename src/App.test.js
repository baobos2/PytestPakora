// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders PytestPakora title', () => {
    render(<App />);
    const titleElement = screen.getByText(/PytestPakora/i);
    expect(titleElement).toBeInTheDocument();
});
