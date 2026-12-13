export const n = x => x.toLocaleString('id-ID');
export const today = () => new Date().toLocaleDateString('en-CA');
export const isValidEmail = value => (value || '').trim().includes('@');
export const initial = value => ((value || '').trim()[0] || '?').toUpperCase();
