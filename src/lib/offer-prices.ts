export const OFFER_PRICES = { premium: 39.90, basic: 10.00, upgrade: 29.90 } as const;

export const formatOfferPrice = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
