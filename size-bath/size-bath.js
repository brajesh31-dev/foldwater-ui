const tag='foldwater-size-bath';
export class FoldwaterSizeBath extends HTMLElement {
  #value='medium';#input;#tray;#output;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    const pores=Array.from({length:64},(_,i)=>'<circle style="--d:'+i%13*23+'ms" cx="'+(54+i*179%274)+'" cy="'+(31+i*43%112)+'" r="'+(.65+i%7*.31)+'"/>').join('');
    root.innerHTML=`<style>
    :host{display:block;font:15px system-ui,sans-serif;color:#e6eacb}section{background:linear-gradient(145deg,#686041,#39463e 50%,#153235);border:1px solid #a5ab7a;border-radius:20px;padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #4c5140,inset 0 0 0 6px #a2a382,0 16px 38px #18232974}header{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap;color:#e9dda5;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{width:100%;display:block;border-radius:11px;border:1px solid #dcc39d71;margin:12px 0;background:#183c42}.film{transform:scaleY(calc(.30 + var(--ratio,.5)*.65));transform-origin:180px 146px;transition:transform 700ms cubic-bezier(.13,.61,.22,1)}.sheen{opacity:calc(.17 + var(--ratio,.5)*.58);transform:translateY(calc((1 - var(--ratio,.5))*34px));transition:transform 645ms,opacity 450ms}.pores circle{fill:#492e3b;opacity:calc(.56 - var(--ratio,.5)*.40);transition:opacity .46s var(--d)}
    label{display:block;font-weight:650}select{min-height:44px;color:#fff4d3;background:#36433c;border:1px solid #b9ad7e;border-radius:8px;font:inherit;padding:0 12px;margin-top:4px}select:focus-visible{outline:2px solid white;outline-offset:3px}small{display:block;margin-top:8px;color:#d0d7b6}@media(prefers-reduced-motion:reduce){.film,.sheen,.pores circle{transition:none}}</style>
    <section><header><span>FW · 06 / SIZING RESERVOIR</span><output aria-hidden="true">MEDIUM</output></header>
    <svg viewBox="0 0 380 174" aria-hidden="true"><defs><radialGradient id="pool"><stop stop-color="#6f8778"/><stop offset="1" stop-color="#193237"/></radialGradient><linearGradient id="bath" x2=".8" y2="1"><stop stop-color="#e9dba569"/><stop offset=".38" stop-color="#e4a35fc4"/><stop offset="1" stop-color="#737b51"/></linearGradient><clipPath id="tray"><rect x="24" y="20" width="332" height="132" rx="23"/></clipPath></defs>
    <rect x="8" y="7" width="364" height="160" rx="32" fill="#685d43" stroke="#cfb678"/><rect x="18" y="14" width="344" height="144" rx="25" fill="#163239" stroke="#9a8660"/>
    <g clip-path="url(#tray)"><rect width="380" height="174" fill="url(#pool)"/><path d="M41 33 335 38 320 143 49 136Z" fill="#d0c098" stroke="#e2ce99"/><g class="pores">${pores}</g>
    <path class="film" d="M12 60Q89 39 160 56T369 45V172H12Z" fill="url(#bath)"/><path class="sheen" d="M23 75c92-24 157 5 221-2s86-13 112-8m-329 35c123-27 125 7 211 0s96-14 118-10" fill="none" stroke="#fff2bb" stroke-width="1.2"/></g>
    <rect x="24" y="20" width="332" height="132" rx="23" fill="none" stroke="#e2c78a72" stroke-width="1.4"/><path d="M137 18h106M137 154h106" stroke="#d8c08993" stroke-width="2"/></svg>
    <label for="sizing">Sizing concentration</label><select id="sizing"><option value="thin">Thin wash</option><option value="medium" selected>Medium wash</option><option value="rich">Rich wash</option></select><small>Choose how much sizing fills the paper’s pores.</small></section>`;
    this.#tray=root.querySelector('section');this.#input=root.querySelector('select');this.#output=root.querySelector('output');this.#input.addEventListener('change',()=>{this.value=this.#input.value;this.dispatchEvent(new CustomEvent('foldwater-change',{detail:{value:this.value},bubbles:true,composed:true}));});
  }
  connectedCallback(){this.value=this.getAttribute('value')??this.#value;}
  get value(){return this.#value;}
  set value(value){const ratio=new Map([['thin',.12],['medium',.5],['rich',1]]).get(value);if(ratio===undefined)return;this.#value=value;this.#input.value=value;this.#output.value=value.toUpperCase();this.#tray.style.setProperty('--ratio',String(ratio));}
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterSizeBath);
