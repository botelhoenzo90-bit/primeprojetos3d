import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import RedesignedOfferSection from '../components/RedesignedOfferSection';
import { CHECKOUT_URLS } from '../lib/checkout-links';

afterEach(() => {
  cleanup();
  history.replaceState(null, '', '/');
});

describe('Oferta redesenhada', () => {
  it('mantém as UTMs no checkout Premium', () => {
    history.replaceState(null, '', '/?utm_source=FB&utm_campaign=comparacao%7C123&fbclid=abc123');
    render(<RedesignedOfferSection />);
    const href = screen.getByRole('link', { name: /Quero o plano completo/i }).getAttribute('href') ?? '';
    expect(href).toContain('utm_source=FB');
    expect(href).toContain('utm_campaign=comparacao%7C123');
    expect(href).toContain('fbclid=abc123');
  });

  it('apresenta o upgrade de R$ 29,90 ao escolher o Básico', () => {
    render(<RedesignedOfferSection />);
    fireEvent.click(screen.getByRole('button', { name: /Escolher plano básico/i }));
    expect(screen.getByRole('link', { name: /Garantir tudo por/i })).toHaveAttribute('href', CHECKOUT_URLS.upgrade);
  });
});
