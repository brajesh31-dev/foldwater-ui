const tag = 'foldwater-wick-gate';
export class FoldwaterWickGate extends HTMLElement {
  #open=false; #panel; #button; #output;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    const fibers=Array.from({length:32},(_,i)=>{
      const x=41+i*9,y=29+i*71%35;return '<path style="--delay:'+i*12+'ms" d="M'+x+' '+y+'q'+(-9+i%4*5)+' 43 '+(i%7-3)*4+' 108"/>';
    }).join('');
    root.innerHTML=`<style>
      :host{display:block;color:#f9efde;font:15px system-ui,sans-serif}section{background:linear-gradient(158deg,#4f382d,#292b26 50%,#36262a);border:1px solid #816652;border-radius:20px;padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #4d3931,inset 0 0 0 6px #906f55,0 18px 44px #141b2480}header{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap;color:#f4cbb0;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{width:100%;display:block;margin:12px 0 14px;border-radius:12px;background:#615b44;border:1px solid #ded3b66c}
      .impregnation{transform:scaleY(.08);transform-origin:180px 144px;transition:transform 920ms cubic-bezier(.16,.71,.24,1),opacity 350ms;opacity:.21}[data-open] .impregnation{transform:scaleY(1);opacity:.94}.fiber path{fill:none;stroke:#6b3340;stroke-opacity:.28;transition:stroke-opacity .64s var(--delay)}[data-open] .fiber path{stroke-opacity:.7}.flap{transform-origin:180px 142px;transition:transform .46s cubic-bezier(.2,.69,.18,1.24)}[data-open] .flap{transform:translateY(5px) rotateX(32deg) scaleY(.71)}
      button{font:700 1rem system-ui,sans-serif;min-height:44px;border-radius:8px;padding:0 13px;color:#ffe4cc;border:1px solid #d99471;background:#723e36;cursor:pointer}button[aria-pressed=true]{color:#331c2a;background:#f3c1aa}button:focus-visible{outline:2px solid white;outline-offset:3px}.hint{font-size:.88rem;color:#f1d5bd;margin:8px 0 0}
      @media(prefers-reduced-motion:reduce){.impregnation,.fiber path,.flap{transition:none}}</style>
      <section><header><span>FW · 03 / CAPILLARY GATE</span><output aria-hidden="true">SEALED</output></header>
      <svg viewBox="0 0 360 166" aria-hidden="true"><defs>
        <linearGradient id="stock" x2=".7" y2="1"><stop stop-color="#eadbb7"/><stop offset=".25" stop-color="#c6b28b"/><stop offset=".57" stop-color="#e6cfa1"/><stop offset="1" stop-color="#836f57"/></linearGradient>
        <radialGradient id="wash" cx=".49" cy="1" r=".92"><stop stop-color="#561e40"/><stop offset=".29" stop-color="#7e2d49"/><stop offset=".54" stop-color="#bf534b"/><stop offset=".81" stop-color="#ed9c6f"/><stop offset="1" stop-color="#f7c791" stop-opacity=".12"/></radialGradient>
        <pattern id="grain" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M0 3l7-2m-6 6l7-3m-5-1 3-2" stroke="#5f393b43" stroke-width=".5"/></pattern>
        <clipPath id="paper"><path d="M30 18H331L326 144H37Z"/></clipPath>
      </defs>
      <g clip-path="url(#paper)"><rect width="360" height="166" fill="url(#stock)"/><rect width="360" height="166" fill="url(#grain)"/><path class="impregnation" d="M31 143V84C49 82 75 94 87 65S112 62 126 45 148 58 166 36 190 53 215 47 252 72 267 60 295 82 330 68V144Z" fill="url(#wash)"/><g class="fiber">${fibers}</g></g>
      <path d="M30 18H331L326 144H37Z" fill="none" stroke="#f9e4c0" stroke-width="1.2"/><g class="flap"><path d="M33 131 327 131 320 153 42 153Z" fill="#50313b" stroke="#ba7962"/><path d="M38 136h282m-279 12h277" stroke="#eeb88c" stroke-opacity=".62"/></g></svg>
      <button type="button" aria-pressed="false">Wick gate</button><p class="hint">Lift the flap and watch color climb irregular paper fibers.</p></section>`;
    this.#panel=root.querySelector('section');this.#button=root.querySelector('button');this.#output=root.querySelector('output');
    this.#button.addEventListener('click',()=>{
      this.open=!this.open;
      this.dispatchEvent(new CustomEvent('foldwater-change',{detail:{open:this.open},bubbles:true,composed:true}));
    });
  }
  connectedCallback(){this.open=this.hasAttribute('open')||this.#open;}
  get open(){return this.#open;}
  set open(value){
    this.#open=Boolean(value);this.#panel.toggleAttribute('data-open',this.#open);
    this.#button.setAttribute('aria-pressed',String(this.#open));
    this.#output.value=this.#open?'WICKING':'SEALED';
  }
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterWickGate);
