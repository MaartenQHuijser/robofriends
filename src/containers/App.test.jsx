import React from 'react';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App';

const users = [
  { id: 1, name: 'Leanne Graham', email: 'leanne@example.com' },
  { id: 2, name: 'Ervin Howell', email: 'ervin@example.com' },
];

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve({ json: () => Promise.resolve(users) }))
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test('shows loading, then the robots', async () => {
  render(<App />);
  expect(screen.getByText('Loading')).toBeInTheDocument();
  expect(await screen.findByText('Leanne Graham')).toBeInTheDocument();
  expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
});

test('filters robots by search text', async () => {
  render(<App />);
  await screen.findByText('Leanne Graham');
  fireEvent.change(screen.getByPlaceholderText('search robot'), {
    target: { value: 'ervin' },
  });
  expect(screen.queryByText('Leanne Graham')).not.toBeInTheDocument();
  expect(screen.getByText('Ervin Howell')).toBeInTheDocument();
});
