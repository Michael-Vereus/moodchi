export function EyeIcon({ off }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">{off ? <><path d="M3 3l18 18" /><path d="M10.6 10.6a2 2 0 002.8 2.8" /><path d="M9.9 5.2A10.9 10.9 0 0112 5c6 0 9.5 7 9.5 7a17.8 17.8 0 01-3.2 4.2M6.2 6.2C3.9 7.9 2.5 12 2.5 12S6 19 12 19c1.4 0 2.7-.4 3.9-1" /></> : <><path d="M2.5 12S6 5 12 5s9.5 7 9.5 7S18 19 12 19 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>}</svg>;
}

export function BackIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true"><path d="M19 12H5m0 0l7 7m-7-7l7-7" /></svg>;
}

export function UploadIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-8 text-grape" aria-hidden="true"><path d="M12 16V4m0 0L8 8m4-4l4 4" /><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" /></svg>;
}
