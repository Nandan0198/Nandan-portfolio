import React from 'react'

export function Star() {
  return <svg className="star" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
    {[0,30,60,90,120,150].map(angle=><rect key={angle} x="17.5" width="5" height="40" transform={'rotate('+angle+' 20 20)'}/>)}
  </svg>
}

export function Scribble() {
  return <svg className="rays" viewBox="0 0 103 97" fill="currentColor" aria-hidden="true">
    <path d="M7 25L12 18 57 63 56 68 44 61 12 37ZM45 5L51 1 67 47 64 51 58 43ZM1 67L3 61 43 79 46 84 38 84 13 76Z"/>
  </svg>
}

export function Waves(){
  return <svg className="waves" viewBox="0 0 1440 250" fill="none" aria-hidden="true">
    {Array.from({length:10},(_,i)=><path key={i} stroke="currentColor" strokeWidth="1.3" transform={`translate(0 ${i*13})`} d={`M-30 100Q166 ${-50+i*5} 394 48T828 46T1180 56T1480 23`}/>)}
  </svg>
}

function Box(){
  return <g stroke="#11110f" strokeWidth="5" strokeLinejoin="round">
    <path d="M125 105L240 47 355 105V228L240 289 125 228Z" fill="#ffe34d"/>
    <path d="M125 105L240 47 355 105 240 165Z" fill="#fff4bf"/>
    <path d="M240 165L355 105V228L240 289Z" fill="url(#hatch)"/>
    <path d="M166 84L199 68 312 127V171L297 168 280 188V144Z" fill="#11110f" strokeWidth="2"/>
    <g transform="translate(143 156) skewY(27)">
      <rect width="61" height="63" fill="#fff4bf" strokeWidth="3"/>
      <path d="M8 9H53M8 17H31M8 33V54M15 33V54M24 33V54M29 33V54M37 33V54M47 33V54M52 33V54" strokeWidth="3"/>
    </g>
    <path fill="none" d="M37 179L91 207 68 211M91 207L81 183M382 201L448 168 436 196M448 168L419 165"/>
  </g>
}

function Journal(){
  return <g transform="rotate(-15 240 170)" stroke="#12110f" strokeWidth="5" strokeLinejoin="round">
    <rect x="159" y="62" width="183" height="231" rx="16" fill="#11110f"/>
    <rect x="148" y="55" width="183" height="228" rx="13" fill="#fff4de"/>
    <path d="M169 272H326M169 262H326" strokeWidth="2"/>
    <rect x="145" y="43" width="186" height="208" rx="11" fill="#ff6146"/>
    <path d="M173 43H194V250H173Z" fill="url(#hatch)"/>
    <path d="M235 139V119a22 22 0 0 1 44 0v20" strokeWidth="10" fill="none"/>
    <rect x="217" y="132" width="80" height="61" rx="5" fill="#fff4de"/>
    <path d="M257 156V177" strokeWidth="10"/>
    <circle cx="257" cy="157" r="7"/>
    <path d="M126 101L87 83M124 126L75 127M128 151L95 168M366 209L390 199M366 229H408M365 249L394 263"/>
  </g>
}

export function ProjectArt({index}) {
  return <span className={'art art'+index} aria-hidden="true">
    <svg viewBox="0 0 480 335">
      <defs>
        <pattern id={'lines'+index} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r=".8" fill="#11110f" opacity=".45"/>
        </pattern>
        {index===0 && <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M0 0V5" stroke="#11110f" strokeWidth="4"/>
        </pattern>}
      </defs>
      <rect width="480" height="335" fill={'url(#lines'+index+')'}/>
      <path d="M15 32V15H32M448 15H465V32M15 303V320H32M448 320H465V303" stroke="#11110f" strokeWidth="2" fill="none"/>
      <ellipse cx="243" cy="274" rx="133" ry="20" fill="#11110f" opacity=".15"/>
      {index===0 ? <Box/> : <Journal/>}
    </svg>
  </span>
}
