/* Kahve çekirdeği ve fincan çizimleri */
export function Bean({ size = 18, className = "" }) {
  return (
    <svg className={"bean " + className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="7.5" ry="10" transform="rotate(35 12 12)" fill="currentColor" />
      <path d="M8.2 18.6c2.6-2.2 1.2-5.2 3.6-7.4s5.2-1.4 4.4-5.6" fill="none" stroke="var(--bg)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/* Günlük hedef fincanı: fill 0..1 */
export function Cup({ fill = 0, size = 120 }) {
  const f = Math.max(0, Math.min(1, fill)), top = 30, bottom = 92, y = bottom - (bottom - top) * f;
  return (
    <svg className="cup" width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={`Fincan %${Math.round(f * 100)} dolu`}>
      <defs><clipPath id="cupIn"><path d="M22 30h64l-6 56a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" /></clipPath></defs>
      {f >= 1 && <g className="steam"><path d="M42 22c-4-5 4-8 0-14" /><path d="M56 22c-4-5 4-8 0-14" /><path d="M70 22c-4-5 4-8 0-14" /></g>}
      <path d="M22 30h64l-6 56a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" fill="var(--tint)" />
      <g clipPath="url(#cupIn)">
        <rect x="0" y={y} width="120" height="120" fill="var(--coffee)" />
        {f > 0 && <rect x="0" y={y} width="120" height="4" fill="var(--crema)" />}
      </g>
      <path d="M22 30h64l-6 56a8 8 0 0 1-8 7H36a8 8 0 0 1-8-7z" fill="none" stroke="var(--blue)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M85 42h6a10 10 0 0 1 0 20h-8" fill="none" stroke="var(--blue)" strokeWidth="4" strokeLinecap="round" />
      <path d="M12 100h88" stroke="var(--blue)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/* Çekirdek yağmuru (konu bitince, test geçince). */
export function BeanRain({ n = 26 }) {
  return <div className="beanrain" aria-hidden="true">{Array.from({ length: n }, (_, i) =>
    <span key={i} style={{ left: (i * 37) % 100 + "%", animationDelay: (i % 9) * 0.09 + "s", "--r": ((i * 53) % 360) + "deg", "--s": 0.7 + (i % 4) * 0.2 }}><Bean size={26} /></span>)}</div>;
}
