/* Tezgâhtaki eşyalar. İçecek bardaklarıyla aynı çizim dili: koyu kahve kontur, yumuşak hacim, sol üstten ışık. */
const K = "#2b1310";
const Defs = () => <defs>
  <linearGradient id="ba-wine" x1="0" x2="1"><stop offset="0" stopColor="#a84a5f" /><stop offset=".22" stopColor="#8b3146" /><stop offset=".75" stopColor="#6a2035" /><stop offset="1" stopColor="#48131f" /></linearGradient>
  <linearGradient id="ba-wineV" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a5465b" /><stop offset=".5" stopColor="#7c293d" /><stop offset="1" stopColor="#521625" /></linearGradient>
  <linearGradient id="ba-brass" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f6dfa6" /><stop offset=".45" stopColor="#d0a257" /><stop offset="1" stopColor="#8b6530" /></linearGradient>
  <linearGradient id="ba-steel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f5ece0" /><stop offset=".5" stopColor="#c9b8a6" /><stop offset="1" stopColor="#8d7a6b" /></linearGradient>
  <linearGradient id="ba-dark" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2c1a17" /><stop offset="1" stopColor="#120908" /></linearGradient>
  <linearGradient id="ba-cup" x1="0" x2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset=".6" stopColor="#efe0c8" /><stop offset="1" stopColor="#c8b194" /></linearGradient>
</defs>;

export function Register() {
  return <svg className="art regart" viewBox="0 0 190 196" aria-hidden="true"><Defs />
    <ellipse cx="95" cy="188" rx="92" ry="7" fill="#000" opacity=".35" />
    {/* ekran */}
    <rect x="86" y="58" width="18" height="16" fill="url(#ba-brass)" stroke={K} strokeWidth="2.5" />
    <rect x="30" y="5" width="130" height="58" rx="11" fill="url(#ba-brass)" stroke={K} strokeWidth="3" />
    <rect x="38" y="12" width="114" height="44" rx="6" fill="url(#ba-dark)" stroke={K} strokeWidth="2" />
    <path d="M42 16h70l-22 36H42z" fill="#fff" opacity=".05" />
    {/* gövde */}
    <path d="M36 72h118c6 0 9 3 10 8l12 62H14l12-62c1-5 4-8 10-8z" fill="url(#ba-wine)" stroke={K} strokeWidth="3" strokeLinejoin="round" />
    <path d="M37 78h70" stroke="#e09aa8" strokeWidth="3" strokeLinecap="round" opacity=".55" />
    <path d="M42 84h106l8 46H34z" fill="#4a1422" opacity=".55" />
    {[0, 1, 2].map(r => [0, 1, 2, 3].map(c => { const w = 1 + r * 0.06, x = 95 + (c - 1.5) * 25 * w, y = 94 + r * 14.5;
      return <g key={r + "" + c}><rect x={x - 9 * w} y={y - 4} width={18 * w} height="10" rx="5" fill="#8a6b4d" /><rect x={x - 9 * w} y={y - 6} width={18 * w} height="10" rx="5" fill={c === 3 ? "url(#ba-brass)" : "url(#ba-cup)"} stroke={K} strokeWidth="1.4" /></g>; }))}
    {/* çekmece */}
    <path d="M10 142h170v8H10z" fill="url(#ba-brass)" stroke={K} strokeWidth="2.5" />
    <rect x="8" y="150" width="174" height="37" rx="4" fill="url(#ba-wineV)" stroke={K} strokeWidth="3" />
    <rect x="18" y="157" width="154" height="23" rx="3" fill="none" stroke="#d0a257" strokeWidth="1.6" opacity=".75" />
    <rect x="76" y="163" width="38" height="9" rx="4.5" fill="url(#ba-brass)" stroke={K} strokeWidth="2" />
  </svg>;
}

export function Machine() {
  return <svg className="art machine" viewBox="0 0 250 206" aria-hidden="true"><Defs />
    <ellipse cx="125" cy="199" rx="120" ry="7" fill="#000" opacity=".35" />
    {/* üstte ısınan fincanlar */}
    {[52, 88, 124].map((x, i) => <g key={x}><path d={`M${x + 28} 16h5a6 6 0 0 1 0 12h-6`} fill="none" stroke={K} strokeWidth="5" /><path d={`M${x + 28} 16h5a6 6 0 0 1 0 12h-6`} fill="none" stroke="#e3d0b4" strokeWidth="2" />
      <path d={`M${x} 11h30l-3 20q-1 4-5 4h-14q-4 0-5-4z`} fill="url(#ba-cup)" stroke={K} strokeWidth="2.4" strokeLinejoin="round" />{i === 1 && <path d={`M${x + 2} 19h26l-1 6h-24z`} fill="#8b3146" />}</g>)}
    <path d="M30 31h190M34 31v12M94 31v12M154 31v12M216 31v12" stroke={K} strokeWidth="6" strokeLinecap="round" /><path d="M30 31h190M34 31v12M94 31v12M154 31v12M216 31v12" stroke="#d0a257" strokeWidth="2.6" strokeLinecap="round" />
    {/* gövde */}
    <path d="M22 42h206c8 0 12 5 12 12v38H10V54c0-7 4-12 12-12z" fill="url(#ba-wineV)" stroke={K} strokeWidth="3" />
    <path d="M22 49h120" stroke="#e7a7b3" strokeWidth="3" strokeLinecap="round" opacity=".5" />
    <path d="M26 92h198v72H26z" fill="url(#ba-dark)" stroke={K} strokeWidth="3" />
    <path d="M10 92h20v78H16zM240 92h-20v78h14z" fill="url(#ba-wine)" stroke={K} strokeWidth="3" strokeLinejoin="round" />
    <path d="M8 88h234v8H8z" fill="url(#ba-brass)" stroke={K} strokeWidth="2.4" />
    {/* gösterge ve isim */}
    <circle cx="206" cy="66" r="14" fill="url(#ba-cup)" stroke={K} strokeWidth="2.6" /><circle cx="206" cy="66" r="10.5" fill="none" stroke="#d0a257" strokeWidth="1.6" /><path d="M206 66l6-7" stroke="#8b3146" strokeWidth="2.6" strokeLinecap="round" />
    <text x="106" y="75" textAnchor="middle" fontFamily="Caveat, cursive" fontWeight="700" fontSize="28" fill="#f3dcae">Kohfee</text>
    {/* iki başlık */}
    {[84, 152].map(x => <g key={x}>
      <rect x={x - 19} y="96" width="38" height="13" rx="3" fill="url(#ba-steel)" stroke={K} strokeWidth="2.4" />
      <path d={`M${x - 16} 109h32l-4 11h-24z`} fill="url(#ba-steel)" stroke={K} strokeWidth="2.4" strokeLinejoin="round" />
      <path d={`M${x - 14} 113l-24 6`} stroke={K} strokeWidth="10" strokeLinecap="round" /><path d={`M${x - 14} 113l-24 6`} stroke="#6a3a26" strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x - 5} 120v5M${x + 5} 120v5`} stroke="#c9b8a6" strokeWidth="3" /></g>)}
    <path d="M147 126v18M157 126v18" stroke="#8a4b26" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M170 146h5a6 6 0 0 1 0 11h-6" fill="none" stroke={K} strokeWidth="4.5" /><path d="M137 142h33l-3 17q-1 4-5 4h-17q-4 0-5-4z" fill="url(#ba-cup)" stroke={K} strokeWidth="2.4" strokeLinejoin="round" /><ellipse cx="153.500" cy="143.500" rx="14" ry="2.600" fill="#7a4424" />
    {/* buhar çubuğu */}
    <path d="M196 96v22q0 10 5 34" fill="none" stroke={K} strokeWidth="7" strokeLinecap="round" /><path d="M196 96v22q0 10 5 34" fill="none" stroke="#d9cab8" strokeWidth="3" strokeLinecap="round" />
    {/* damlalık */}
    <path d="M14 164h222l6 30H8z" fill="url(#ba-wineV)" stroke={K} strokeWidth="3" strokeLinejoin="round" />
    <path d="M24 164h202v7H24z" fill="url(#ba-steel)" stroke={K} strokeWidth="2.200" />
    <path d="M34 167.500h182" stroke={K} strokeWidth="2" strokeDasharray="7 5" />
  </svg>;
}
