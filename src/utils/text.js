// Accent- and case-insensitive text normalisation used by the certificate search.
export const normalize = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export const initials = (name) => name.split(' ').map((w) => w[0]).join('').slice(0, 2);
