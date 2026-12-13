export function Toast({ msg, bad, glow, onClose }) {
  return <button role="status" className={`fixed bottom-4 inset-x-4 z-[60] mx-auto max-w-md card border-4 ${bad ? '!bg-red-50 !border-red-500 !text-red-700' : 'border-ink'}`} onClick={onClose}>{glow && <span className="toast-sparkle" aria-hidden="true"><span className="sparkle">✦</span><span className="sparkle">✦</span><span className="sparkle">✦</span></span>}{msg}</button>;
}
