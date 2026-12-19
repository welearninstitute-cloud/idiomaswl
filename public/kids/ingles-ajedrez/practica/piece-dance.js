// A small articulated chess troupe. Every moving joint has its own local origin.
(() => {
  'use strict';
  let serial = 0;
  const colors = {
    n: ['#9bffe6', '#42e2b5', '#0caa90', '#008579'],
    b: ['#e0ecff', '#93b6ff', '#6488f6', '#4852b9'],
    q: ['#ffd9c4', '#ff9393', '#f85b75', '#b73467']
  };
  const ink = '#112f45';
  const gradient = (id, stops) => `<linearGradient id="${id}" x2=".35" y2="1">
    ${stops.map((color,i) => `<stop offset="${i/(stops.length-1)}" stop-color="${color}"/>`).join('')}
    </linearGradient>`;

  function eye(x,y,size=1) {
    return `<g transform="translate(${x} ${y}) scale(${size})"><g class="wld-eye" stroke="none">
      <ellipse fill="${ink}" rx="6.5" ry="9.5"/>
      <circle fill="white" cx="-1.7" cy="-4" r="2.7"/>
      <circle fill="#7ee6e3" cx="2" cy="3" r="1.45"/>
    </g></g>`;
  }

  function face(queen) {
    return `<g>
      <g fill="#ff7281" stroke="none">
        <ellipse cx="69" cy="94" rx="7" ry="4"/>
        <ellipse cx="123" cy="94" rx="7" ry="4"/>
      </g>
      ${eye(77,84)}${eye(115,84)}
      ${queen ? '<path d="M72 83q-5 -1 -6 -5m54 5q5 -1 6 -5" fill="none" stroke-width="3"/>' : ''}
      <path d="M86 94q10 3 20 0c-3 16-17 16-20 0Z" fill="${ink}" stroke-width="2"/>
      <path d="M90 101q5-5 12 0q-6 7-12 0" fill="#ff8594" stroke="none"/>
    </g>`;
  }

  function knight(body,gold) {
    return `<path fill="${body}" d="M74 54Q57 49 61 27q15 4 22 18Z"/>
      <path fill="#017c76" d="M86 49Q103 25 127 44q-8 0-10 5q24 2 27 24l-11-5q13 14 10 34l-12-11l4 27l-28-7Z"/>
      <path d="M122 55q9 1 13 8m-5 9l6 10" fill="none" stroke="#34c19e" stroke-width="4"/>
      <path fill="${body}" d="M66 124q19-12 23-34l-14 9Q54 115 44 97q-5-11 3-20l15-17q5-17 24-20L88 24q16 4 18 21q21 8 21 37q-1 23 7 42Z"/>
      <path fill="#068577" stroke="none" d="M93 44l-1-12q7 4 8 12Zm9 18q20 9 20 28q-1 18 7 30H94q27-22 8-58"/>
      <path fill="#b8fff0" stroke="none" d="M69 62q2-12 19-14l-8 8Z"/>
      <path d="M56 68q16 4 22 25" fill="none" stroke-width="10"/>
      <path d="M56 68q16 4 22 25" fill="none" stroke="${gold}" stroke-width="4"/>
      <path d="M48 80q5-9 11-9l14 25q-17 12-24 1q-6-8-1-17Z" fill="#d0fff1" stroke="none"/>
      <ellipse cx="53" cy="84" rx="3" ry="4" fill="${ink}" stroke="none" transform="rotate(20 53 84)"/>
      <path d="M56 95q6 2 9-5" fill="none" stroke-width="3"/>
      ${eye(87,68,1.15)}
      <path d="M79 54q5-4 13-1" fill="none" stroke-width="3"/>
      <ellipse cx="97" cy="80" rx="7" ry="4" fill="#ff8d89" stroke="none"/>
      <path d="M105 89l-15 15l9 1l-3 10l17-17l-10 1Z" fill="#ffd34a" stroke-width="2.5"/>
      <path d="M83 43Q69 31 55 51q9-2 14 2q12 1 14-10Z" fill="#08736e"/>
    `;
  }

  function bishop(body,gold) {
    return `<path d="M73 118l5-21h36l5 21Z" fill="${body}"/>
      <path d="M67 103h58q7 0 6 6q-1 6-9 6H70q-9 0-9-6q0-6 6-6Z" fill="${gold}"/>
      <path d="M96 30q11 8 19 16L92 68l3 3l27-18q32 43-7 52q-18 7-41 0Q29 87 96 30Z" fill="${body}"/>
      <path d="M61 77q8-11 24-4q11 5 22 0q16-7 24 4q4 26-35 31Q57 103 61 77Z" stroke="none" fill="#fff6db"/>
      <path d="M74 65l16-19" stroke="#e3f7ff" stroke-width="6"/>
      <circle cx="96" cy="26" r="10" fill="${gold}"/>
      <circle cx="93" cy="23" r="3" fill="white" stroke="none"/>
      ${face(false)}`;
  }

  function queen(body,gold) {
    return `<path d="M68 121q15-12 8-26h40q-7 14 8 26Z" fill="${body}"/>
      <path d="M59 73q0-24 37-24q37 0 37 24v8q0 30-37 30T59 81Z" fill="${body}"/>
      <path d="M61 77q23 0 32-14q6 12 38 15q3 31-35 31T61 77Z" fill="#fff4d6" stroke="none"/>
      ${face(true)}
      <g fill="${gold}"><circle cx="57" cy="99" r="6"/><circle cx="135" cy="99" r="6"/></g>
      <g class="wld-crown" fill="${gold}">
        <path d="M64 63L51 31l27 14l18-22l18 22l27-14l-13 32Q96 55 64 63Z"/>
        <path d="M64 58q32-6 64 0q6 1 4 7t-7 4q-29-5-58 0q-7 1-7-5t4-6Z"/>
        <path d="M96 43l8 11l-8 11l-8-11Z" fill="#ff5270" stroke-width="3"/>
        <circle cx="50" cy="31" r="6.5"/><circle cx="96" cy="23" r="7.5"/><circle cx="142" cy="31" r="6.5"/>
        <path d="M65 48l3 5m9 10l6-1m11-40l1-1" stroke="white" stroke-width="4"/>
      </g>`;
  }

  // Draw the right limbs in local coordinates and reflect for the left.
  function arms(side, gold) {
    const left = side==='l';
    return `<g class="wld-${side}" transform="translate(${left?68:124} 107) scale(${left?-1:1} 1)">
      <g class="wld-shoulder" transform="rotate(${left?25:-24})">
        <path d="M-3 0H18" stroke-width="12"/>
        <path d="M0-1H18" stroke="#4d718d" stroke-width="5"/>
        <g transform="translate(18 0)"><g class="wld-elbow" transform="rotate(-40)">
          <path d="M0 0H14" stroke-width="11"/>
          <path d="M0-1H10" stroke="#4d718d" stroke-width="4"/>
          <g transform="translate(13 0)">
            <g class="wld-glove" fill="#f8ffff">
              <path d="M-3-6Q6-18 11-11Q21-13 21-5Q26 0 21 6Q20 13 6 11L-3 7Z"/>
              <path d="M5-6q5 1 6-5m10 6h-5" fill="none" stroke-width="2.5"/>
              <path d="M4 6q12 2 16-3Q20 11 4 9Z" fill="#b0d5e8" stroke="none"/>
            </g>
            <rect x="-5" y="-10" width="9" height="20" rx="4.5" fill="${gold}" stroke-width="3"/>
          </g>
        </g></g>
      </g>
    </g>`;
  }

  function leg(side,body) {
    const left = side==='l';
    return `<g class="wld-${side}" transform="translate(${left?80:112} 126) scale(${left?-1:1} 1)">
      <g class="wld-thigh" transform="rotate(-22)">
        <path d="M0 0V16" stroke-width="12"/>
        <path d="M-1 3V16" stroke="#4d718d" stroke-width="5"/>
        <g transform="translate(0 16)"><g class="wld-shin" transform="rotate(26)">
          <path d="M0 0V16" stroke-width="11"/>
          <path d="M-1 0V13" stroke="#4d718d" stroke-width="4"/>
          <g transform="translate(0 15)"><g class="wld-shoe" transform="rotate(-4)">
            <path d="M-9 7V-4q0-5 6-5h10q3 0 6 5q12 0 12 12Z" fill="${body}"/>
            <path d="M5-7l-4 4m11-1L8 0" fill="none" stroke="white" stroke-width="3"/>
            <rect x="-10" y="6" height="8" width="36" rx="4" fill="white" stroke-width="3"/>
          </g></g>
        </g></g>
      </g>
    </g>`;
  }

  function clear(host) {
    host?.querySelector(':scope > .wl-dance')?.remove();
  }

  function play(host, piece, {loop=false}={}) {
    if (!host) return;
    const type = typeof piece === 'string' && Object.hasOwn(colors,piece) ? piece : 'n';
    const id = `wld-${++serial}`;
    const body = `url(#${id})`, gold = `url(#${id}-gold)`;
    const head = {n:knight,b:bishop,q:queen}[type];
    const decor = [[27,54,1],[149,152,.75],[37,150,.65],[72,17,.45]].map(([x,y,s],i)=>
      `<g transform="translate(${x} ${y}) scale(${s})"><path class="wld-star" style="--wld-delay:${-i*120}ms"
          fill="${i%2?'#6bebcc':'#ffce43'}" stroke-width="2.5" d="M0-13Q2-3 11 0Q2 3 0 13Q-2 3-11 0Q-2-3 0-13Z"/></g>`
    ).join('');
    clear(host);
    host.insertAdjacentHTML('beforeend',`<svg xmlns="http://www.w3.org/2000/svg" class="wl-dance wld-${type}${loop?' wld-loop':''}" viewBox="-3 -3 198 198"
        width="100%" height="100%" stroke="${ink}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <defs>${gradient(id,colors[type])}${gradient(id+'-gold',['#fff89d','#ffd051','#fa9b31'])}</defs>
        <ellipse class="wld-shadow" cx="96" cy="171" rx="52" ry="9" fill="#085a5a" opacity=".18" stroke="none"/>
        ${decor}
        <g transform="translate(166 43) rotate(-16)">
          <g class="wld-notes" fill="${gold}" stroke-width="3">
            <path d="M-11 8V-11L7-13V5H3V-5L-7-4V8Z"/>
            <ellipse cx="-12" cy="8" rx="5.8" ry="4.6"/>
            <ellipse cx="3" cy="5" rx="5.8" ry="4.6"/>
          </g>
        </g>
        <g class="wld-hop">
          ${leg('l',body)}${leg('r',body)}
          <g class="wld-lean">
            ${arms('l',gold)}${arms('r',gold)}
            ${head(body,gold)}
            <path d="M66 112Q96 116 126 112q7 0 7 8l4 2q6 12-6 12H61q-12 0-6-12l4-2q0-8 7-8Z" fill="${body}"/>
            <path d="M60 121q36 5 72 0" stroke="${ink}" stroke-width="3" fill="none"/>
            <path d="M66 117l7 1m-12 9h9" stroke="#ffffff" opacity=".8" stroke-width="3"/>
            <circle cx="96" cy="123" r="9" fill="${gold}" stroke-width="3"/>
            <path d="M96 117l5 6l-5 6l-5-6Z" fill="${colors[type][3]}" stroke="none"/>
          </g>
        </g>
      </svg>`);
  }

  globalThis.WeLearnDance = {play,clear};
})();
