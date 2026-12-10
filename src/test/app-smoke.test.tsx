import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';
import tokensCss from '../styles/tokens.css?raw';

function getTokenHexValue(cssText: string, tokenName: string): string {
  const tokenRegex = new RegExp(`${tokenName}:\\s*(#[0-9a-fA-F]{6})\\s*;`);
  const match = cssText.match(tokenRegex);
  if (!match) {
    throw new Error(`Token ${tokenName} não encontrado em tokens.css`);
  }
  const tokenValue = match[1];
  if (!tokenValue) {
    throw new Error(`Valor do token ${tokenName} inválido em tokens.css`);
  }
  return tokenValue;
}

function getRelativeLuminance(hexColor: string): number {
  const normalized = hexColor.replace('#', '');
  const toLinear = (start: number): number => {
    const channel = Number.parseInt(normalized.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  };
  const r = toLinear(0);
  const g = toLinear(2);
  const b = toLinear(4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getContrastRatio(firstHex: string, secondHex: string): number {
  const firstLuminance = getRelativeLuminance(firstHex);
  const secondLuminance = getRelativeLuminance(secondHex);
  const lighter = Math.max(firstLuminance, secondLuminance);
  const darker = Math.min(firstLuminance, secondLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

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

  it('garante contraste mínimo de 3:1 do foco nos fundos claro e escuro', () => {
    const focusColor = getTokenHexValue(tokensCss, '--cn-foco');
    const paperColor = getTokenHexValue(tokensCss, '--cn-papel');
    const navyColor = getTokenHexValue(tokensCss, '--cn-azul-norte');
    const lightContrastRatio = getContrastRatio(focusColor, paperColor);
    const darkContrastRatio = getContrastRatio(focusColor, navyColor);

    expect(lightContrastRatio).toBeGreaterThanOrEqual(3);
    expect(darkContrastRatio).toBeGreaterThanOrEqual(3);
  });
});
