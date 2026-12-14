const tag = 'foldwater-crease-release';
export class FoldwaterCreaseRelease extends HTMLElement {
  #value = 32;
  #input;
  #gauge;
  #case;
  constructor() {
    super();
    const root = this.attachShadow({mode:'open'});
    const engraved = Array.from({length:19},(_,i)=>'<path d="M'+(58+i*18)+' 12v6m0 151v5"/>').join('');
    const wakes = Array.from({length:10},(_,i)=>'<ellipse style="--delay:'+i*47+'ms" cx="220" cy="134" rx="'+(30+20*i)+'" ry="'+(4+3*i)+'"/>').join('');
    root.innerHTML = `<style>
    :host{display:block;font:15px system-ui,sans-serif;color:#eff4db}
    section{border:1px solid #594f3e;border-radius:20px;background:linear-gradient(162deg,#3a3526,#141f20 56%,#122427);padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #36352b,inset 0 0 0 6px #826e4e8c,0 16px 46px #151b1987}
    header{display:flex;gap:10px;align-items:baseline;justify-content:space-between;flex-wrap:wrap;font:750 12px ui-monospace,monospace;letter-spacing:.12em;color:#edd3a1}output{font-size:1.1rem;color:#f9edca}
    svg{width:100%;display:block;background:#0e282b;border:1px solid #97ac914d;border-radius:12px;margin:12px 0 16px}.crease{transform-origin:220px 108px;transform:translateY(calc(var(--release,0) * -15px)) scaleX(calc(.66 + var(--release,0) * .34));transition:transform 240ms cubic-bezier(.15,.74,.19,1.2)}.leaf{transform-origin:220px 108px;transition:transform 320ms cubic-bezier(.15,.68,.2,1.2),opacity 220ms}.left{transform:skewY(calc(14deg - var(--release,0) * 14deg));opacity:calc(.68 + var(--release,0) * .32)}.right{transform:skewY(calc(var(--release,0) * 14deg - 14deg))}.wake ellipse{stroke:#a5e2cc;stroke-width:.8;fill:none;opacity:calc(.64 - var(--release,0) * .42);transform-origin:220px 134px;transform:scale(calc(.52 + var(--release,0) * .48));transition:transform 410ms var(--delay) cubic-bezier(.16,.75,.23,1),opacity 450ms var(--delay)}.glint{opacity:calc(.2 + var(--release,0) * .7);transition:opacity .35s}
    label{display:block;font-weight:700}.hint{color:#c1c3a9;font-size:.88rem}input{width:100%;height:44px;accent-color:#f7da96;margin:0}input:focus-visible{outline:2px solid white;outline-offset:4px}
    @media(prefers-reduced-motion:reduce){.crease,.leaf,.wake ellipse,.glint{transition:none}}
    </style><section><header><span>FW · 01 / LACQUER HINGE</span><output aria-hidden="true">32%</output></header>
    <svg viewBox="0 0 440 184" aria-hidden="true"><defs>
    <radialGradient id="water"><stop stop-color="#376361"/><stop offset="1" stop-color="#102827"/></radialGradient>
    <linearGradient id="gold" x2=".65" y2="1"><stop stop-color="#f6ce87"/><stop offset=".24" stop-color="#a84832"/><stop offset=".31" stop-color="#700e13"/><stop offset=".64" stop-color="#cb4834"/><stop offset=".91" stop-color="#711c27"/><stop offset="1" stop-color="#d97a4b"/></linearGradient>
    <linearGradient id="ink" x2=".85" y2="1"><stop stop-color="#db6944"/><stop offset=".38" stop-color="#89332b"/><stop offset=".62" stop-color="#511523"/><stop offset="1" stop-color="#9d442e"/></linearGradient>
    <pattern id="fibers" patternUnits="userSpaceOnUse" width="6" height="7"><path d="M0 1l6-1m-6 4l6-1m-6 3l6-1" stroke="#fff9e346" stroke-width=".4"/></pattern>
    <filter id="shadow" x="-30%" y="-35%" width="170%" height="192%"><feDropShadow dx="0" dy="15" stdDeviation="9" flood-color="#080e11" flood-opacity=".76"/></filter>
    </defs><rect width="440" height="184" fill="url(#water)"/>
    <g fill="none" stroke="#dcd3a245" stroke-width=".7"><path d="M18 23V11h20m384 12V11h-20M18 161v12h20m384-12v12h-20"/>${engraved}</g>
    <g class="wake">${wakes}</g>
    <g class="crease" filter="url(#shadow)">
      <g class="leaf left"><path d="M219 108 84 55l47-17 89 36Z" fill="url(#gold)" stroke="#be8060"/><path d="M219 108 84 55l50 74 86-13Z" fill="url(#ink)" stroke="#c97458"/><path d="M84 55l135 53-85 21z" fill="url(#fibers)"/><path class="glint" d="m101 62 111 43-75 18" fill="none" stroke="#ffd88f" stroke-width=".8"/></g>
      <g class="leaf right"><path d="M220 108 356 55l-47-17-89 36Z" fill="url(#ink)" stroke="#b86e54"/><path d="M220 108 356 55l-50 74-86-13Z" fill="url(#gold)" stroke="#db845f"/><path d="m356 55-136 53 86 21z" fill="url(#fibers)"/><path class="glint" d="m341 62-114 44 76 16" fill="none" stroke="#ffe0a8" stroke-width=".8"/></g>
      <path d="M220 75v42" stroke="#ffe2a6" stroke-opacity=".78"/>
    </g></svg>
    <label for="release">Release crease tension</label><input id="release" type="range" min="0" max="100" step="1" value="32"><span class="hint">Drag or use the arrow keys. The paper opens before its reflection catches up.</span></section>`;
    this.#input=root.querySelector('input'); this.#gauge=root.querySelector('output'); this.#case=root.querySelector('section');
    this.#input.addEventListener('input',()=>{
      this.value=this.#input.value;
      this.dispatchEvent(new CustomEvent('foldwater-input',{detail:{value:this.value},bubbles:true,composed:true}));
    });
  }
  connectedCallback(){this.value=this.getAttribute('value')??this.#value;}
  get value(){return this.#value;}
  set value(raw){
    const n=Number(raw);if(!Number.isFinite(n))return;
    this.#value=Math.round(Math.min(100,Math.max(0,n)));
    this.#input.value=String(this.#value);this.#gauge.value=this.#value+'%';
    this.#input.setAttribute('aria-valuetext',this.#value+' percent released');
    this.#case.style.setProperty('--release',String(this.#value/100));
  }
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterCreaseRelease);
