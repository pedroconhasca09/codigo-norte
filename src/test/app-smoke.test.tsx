import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('App', () => {
  it('renderiza estrutura semântica e conteúdo inicial da fundação', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /navegação principal/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /código norte/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /carreiras, stacks e salários para quem está começando em desenvolvimento/i,
      })
    ).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /logotipo código norte/i })).not.toBeInTheDocument();
  });
});
