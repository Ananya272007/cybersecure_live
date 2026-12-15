export default function EditorialVisual() {
  return (
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-md mx-auto"
      role="img"
      aria-label="Editorial illustration of citizen data protection and legal consent"
    >
      {/* Background Paper Frame */}
      <rect x="24" y="20" width="372" height="300" rx="16" fill="#EFECE6" />
      <rect x="44" y="40" width="332" height="260" rx="12" fill="#FFFFFF" stroke="#0F2537" strokeOpacity="0.12" />

      {/* Top Editorial Rule */}
      <line x1="68" y1="74" x2="210" y2="74" stroke="#0F2537" strokeWidth="3" strokeLinecap="round" />
      <line x1="68" y1="88" x2="165" y2="88" stroke="#1D6F63" strokeWidth="2" strokeLinecap="round" />

      {/* Shield Emblem */}
      <path
        d="M298 62L338 78V116C338 144 320 166 298 176C276 166 258 144 258 116V78L298 62Z"
        fill="#0F2537"
      />
      <path
        d="M298 76L324 87V115C324 135 312 151 298 159C284 151 272 135 272 115V87L298 76Z"
        fill="#1D6F63"
      />
      <path
        d="M287 116L295 124L311 106"
        stroke="#FAF8F5"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Consent & Rights Clauses */}
      <rect x="68" y="122" width="164" height="36" rx="8" fill="#FAF8F5" stroke="#0F2537" strokeOpacity="0.1" />
      <circle cx="88" cy="140" r="6" fill="#1D6F63" />
      <line x1="104" y1="136" x2="210" y2="136" stroke="#0F2537" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="104" y1="145" x2="180" y2="145" stroke="#0F2537" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />

      <rect x="68" y="172" width="164" height="36" rx="8" fill="#FAF8F5" stroke="#0F2537" strokeOpacity="0.1" />
      <circle cx="88" cy="190" r="6" fill="#1D6F63" />
      <line x1="104" y1="186" x2="214" y2="186" stroke="#0F2537" strokeOpacity="0.7" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="104" y1="195" x2="165" y2="195" stroke="#0F2537" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />

      {/* Legal Alert Stamp */}
      <rect x="68" y="228" width="284" height="44" rx="8" fill="#C84B31" fillOpacity="0.1" stroke="#C84B31" strokeOpacity="0.35" />
      <circle cx="90" cy="250" r="7" fill="#C84B31" />
      <line x1="108" y1="245" x2="278" y2="245" stroke="#C84B31" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="108" y1="256" x2="230" y2="256" stroke="#0F2537" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
