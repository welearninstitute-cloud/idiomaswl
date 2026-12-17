/** Ilustración propia de la serie. Se incluye en la página sin pedir otro recurso. */
export default function ListeningArt() {
  return (
    <svg viewBox="0 0 360 164" fill="none" aria-hidden="true" focusable="false">
      <path d="M21 138C24 105 44 82 89 75S137 43 178 29C260 1 330 64 338 135Z" fill="#BCDFE7" opacity=".48" />
      <path d="M10 140c43-9 154-11 234-8l109 8-101 12-131 2Z" fill="#F9CC91" />
      <ellipse cx="178" cy="144" rx="128" ry="7" fill="#DB996A" />
      <g stroke="#25889C" strokeWidth="4" strokeLinecap="round">
        <path d="M36 92v7m8-16v23m8-35v46m8-37v30m8-41v51m8-35v20m8-15v10m174 2v8m8-20v25m8-35v41m8-33v22" />
      </g>
      <path d="M290 110q-46-21-37-54 29 7 37 54Z" fill="#17948E" />
      <path d="M293 113q-23-63 5-93 16 43-5 93Z" fill="#126576" />
      <path d="M294 114q3-58 48-70-4 37-48 70Z" fill="#238D80" />
      <path d="M292 113q29-39 58-31-21 24-58 31Z" fill="#164E64" />
      <path d="m292 112 4-76m-2 73q12-28 36-50m-40 51-30-44m35 44 40-22" stroke="#B9E1A4" strokeWidth="1.8" />
      <path d="m270 108 6 32q15 7 33 0l8-32Z" fill="#E45541" />
      <path d="m272 110 4 30q4 3 19 3l-1-33Z" fill="#FF8957" />
      <rect x="266" y="102" width="55" height="11" rx="4" fill="#FF7344" />
      <path d="M273 113h41" stroke="#BA4736" strokeWidth="3" />

      <path d="M95 99C80 5 222-28 246 78l3 18" stroke="#14215C" strokeWidth="19" />
      <path d="M92 83C87-3 228-23 245 81" stroke="#29589B" strokeWidth="11" />
      <path d="M95 64C108 2 195-6 228 40" stroke="#4286C2" strokeLinecap="round" strokeWidth="4" />
      <path d="M94 76q0 8 2 13m148-14 2 13" stroke="#A8D9EC" strokeWidth="10" />
      <g transform="rotate(-16 97 111)">
        <rect x="75" y="85" width="34" height="52" rx="16" fill="#194178" />
        <rect x="88" y="80" width="22" height="62" rx="11" fill="#EE6040" />
        <rect x="98" y="78" width="22" height="66" rx="11" fill="#122051" />
        <path d="M81 102v14" stroke="#529CD2" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="rotate(16 242 109)">
        <rect x="231" y="86" width="33" height="52" rx="16" fill="#254F91" />
        <rect x="230" y="81" width="21" height="60" rx="10" fill="#F46441" />
        <rect x="218" y="78" width="22" height="66" rx="11" fill="#14215C" />
        <path d="M257 99v14" stroke="#72B1DE" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M245 137c7 20-32 24-50 15s-6-10 1-9" stroke="#14215C" strokeWidth="3" />
      <g transform="rotate(-5 162 111)">
        <rect x="107" y="81" width="115" height="68" rx="7" fill="#B44530" />
        <rect x="105" y="77" width="115" height="68" rx="7" fill="#FFB43D" />
        <rect x="112" y="84" width="101" height="45" rx="4" fill="#FFF2D8" />
        <path d="M112 104h101v14H112z" fill="#F05B40" />
        <rect x="127" y="100" width="71" height="22" rx="11" fill="#13245A" />
        {[139, 186].map(cx => <g key={cx}>
          <circle cx={cx} cy="111" r="8" fill="#F6C694" />
          <circle cx={cx} cy="111" r="5" fill="#14215C" stroke="white" strokeDasharray="2 3.24" strokeWidth="3" />
        </g>)}
        <path d="M151 111h23" stroke="#8CCAD3" strokeWidth="5" />
        <path d="M125 93h75" stroke="#D78359" strokeWidth="2" />
        <path d="m130 145 5-11h55l5 11" fill="#EF833C" />
        <path d="M142 140h4m32 0h4" stroke="#152857" strokeWidth="4" />
      </g>
      <path d="M53 49V28l21-6v20m-21-8 21-6" stroke="#E55540" strokeWidth="4" />
      <ellipse cx="49" cy="49" rx="6" ry="5" fill="#E55540" />
      <ellipse cx="70" cy="42" rx="6" ry="5" fill="#E55540" />
      <path d="M167 35v21q-14-1-12 8t15-2l1-18 11 2-8-9Z" fill="#167387" />
      <path d="m243 11 3 9 9 3-9 3-3 9-3-9-9-3 9-3ZM29 48l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#F6A22C" />
    </svg>
  )
}
