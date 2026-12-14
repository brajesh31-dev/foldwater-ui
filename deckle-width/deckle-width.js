const tag='foldwater-deckle-width';
export class FoldwaterDeckleWidth extends HTMLElement {
  #value=56;#section;#input;#output;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    const grain=Array.from({length:35},(_,i)=>'<path d="M'+(31+i*9)+' 48q'+(2+i%5*5)+' '+(20+i%6*4)+' '+(i%7-3)*3+' 83"/>').join('');
    const fibers=Array.from({length:17},(_,i)=>'<path style="--delay:'+i*9+'ms" d="m245 '+(51+i*4.4)+' '+(4+i%5*2)+' '+((i%5-2)*2)+'"/>').join('');
    root.innerHTML=`<style>
    :host{display:block;font:15px system-ui,sans-serif;color:#f6efdb}section{background:linear-gradient(148deg,#514f37,#292a21 52%,#172321);border:1px solid #786f52;box-shadow:inset 0 0 0 5px #45483a,inset 0 0 0 6px #8f8667,0 16px 38px #16221b78;border-radius:20px;padding:clamp(17px,4vw,32px)}header{display:flex;gap:.5rem;justify-content:space-between;flex-wrap:wrap;color:#e5d2a0;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{display:block;width:100%;margin:12px 0;border-radius:11px;border:1px solid #c2bd8680}
    .jaw{transform:translateX(calc((var(--size,.56) - .56)*110px));transition:transform .36s cubic-bezier(.14,.71,.24,1.15)}.fibers path{stroke:#eee2bb;stroke-width:.95;stroke-dasharray:13;stroke-dashoffset:calc(12 - var(--size,.56)*12);transition:stroke-dashoffset .34s var(--delay)}.water{opacity:calc(.41 - var(--size,.56)*.20);transition:opacity 520ms}
    label{font-weight:650}input{width:100%;height:44px;margin:0;accent-color:#f3e6a6}small{color:#cfc8ad}input:focus-visible{outline:2px solid white;outline-offset:3px}@media(prefers-reduced-motion:reduce){.jaw,.fibers path,.water{transition:none}}</style>
    <section><header><span>FW · 04 / DECKLE FRAME</span><output aria-hidden="true">56 mm</output></header>
    <svg viewBox="0 0 380 176" aria-hidden="true"><defs>
    <linearGradient id="wood" x2=".9" y2="1"><stop stop-color="#777044"/><stop offset=".37" stop-color="#494a31"/><stop offset=".72" stop-color="#242d23"/><stop offset="1" stop-color="#877d50"/></linearGradient>
    <linearGradient id="pulp" x2=".3" y2="1"><stop stop-color="#d0bf86"/><stop offset=".32" stop-color="#f0e4b4"/><stop offset=".79" stop-color="#aea672"/><stop offset="1" stop-color="#7e9368"/></linearGradient>
    <pattern id="screen" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0h4v4" fill="none" stroke="#d2dfa549" stroke-width=".5"/></pattern>
    <clipPath id="paper"><path d="M42 40 336 47 327 126 45 137Z"/></clipPath>
    </defs><rect width="380" height="176" fill="url(#wood)"/><rect x="19" y="25" width="343" height="122" rx="11" fill="#3c584b" stroke="#c2a46c" stroke-width="2"/><rect x="20" y="26" width="340" height="119" rx="10" fill="url(#screen)"/>
    <g clip-path="url(#paper)"><rect width="380" height="176" fill="url(#pulp)"/><g fill="none" stroke="#554e303a" stroke-width=".66">${grain}</g><path class="water" d="M19 127Q88 110 139 128T273 113T369 118V158H19Z" fill="#386b56"/></g>
    <path d="M40 31v105m-8-92h17m-17 11h11m-11 12h15m-15 12h11m-11 12h17m-17 12h11m-11 12h15m-15 12h11" stroke="#f1dfab" stroke-width=".85"/>
    <g class="jaw"><path d="M245 42 358 32v105l-113-7 4-8-5-5 4-6-4-4 4-7-5-5 5-7-3-5 4-7-5-4 4-7-4-7 4-7-3-3Z" fill="#243f35" stroke="#7caa8a"/><g class="fibers">${fibers}</g><path d="M261 40v91m7-94v93" stroke="#687853"/><circle cx="275" cy="85" r="9" fill="#9f9465" stroke="#d6c88f"/><path d="M271 85h8" stroke="#584b36"/></g></svg>
    <label for="width">Paper deckle width</label><input id="width" type="range" min="12" max="90" step="1" value="56"><small>Move the screen jaw to expose a torn fiber edge.</small></section>`;
    this.#section=root.querySelector('section');this.#input=root.querySelector('input');this.#output=root.querySelector('output');this.#input.addEventListener('input',()=>{this.value=this.#input.value;this.dispatchEvent(new CustomEvent('foldwater-input',{detail:{value:this.value},bubbles:true,composed:true}));});
  }
  connectedCallback(){this.value=this.getAttribute('value')??this.#value;}
  get value(){return this.#value;}
  set value(raw){const n=Number(raw);if(!Number.isFinite(n))return;this.#value=Math.round(Math.min(90,Math.max(12,n)));this.#input.value=String(this.#value);this.#input.setAttribute('aria-valuetext',this.#value+' millimeters');this.#output.value=this.#value+' mm';this.#section.style.setProperty('--size',String((this.#value-12)/78));}
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterDeckleWidth);
