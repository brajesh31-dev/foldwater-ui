const tag='foldwater-ferrule-wind';
export class FoldwaterFerruleWind extends HTMLElement {
  #turns=0;#plate;#output;#rewind;#wind;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    const winds=Array.from({length:12},(_,i)=>'<path class="wind" data-turn="'+(i+1)+'" d="M'+(108+i*15)+' 57l12 61m-7-63 12 62"/>').join('');
    root.innerHTML=`<style>
    :host{display:block;font:15px system-ui,sans-serif;color:#ebdfd8}section{background:linear-gradient(150deg,#5b4344,#3b323b 47%,#392a38);border:1px solid #9b7778;border-radius:20px;padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #51353e,inset 0 0 0 6px #aa7773,0 16px 38px #251b286e}header{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap;color:#edbfa6;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{display:block;width:100%;margin:12px 0;border-radius:11px;border:1px solid #da9c886e;background:#231a24}.wind{stroke:#d0ab68;stroke-width:1.25;stroke-dasharray:70;stroke-dashoffset:70;opacity:.21;transition:stroke-dashoffset 530ms cubic-bezier(.17,.47,.19,1),opacity .32s}.wind[data-set]{stroke-dashoffset:0;opacity:1}.guide{transform:translateX(calc(var(--turns,0)*14.5px));transition:transform 370ms cubic-bezier(.14,.67,.21,1.24)}.buttons{display:flex;gap:.55rem;flex-wrap:wrap}button{min-height:44px;color:#fae6d7;background:#543d4d;border:1px solid #bc9479;border-radius:8px;padding:0 .7em;font:650 1rem system-ui,sans-serif;cursor:pointer}button[aria-disabled=true]{opacity:.64;cursor:default}button:focus-visible{outline:2px solid white;outline-offset:3px}@media(prefers-reduced-motion:reduce){.wind,.guide{transition:none}}</style>
    <section><header><span>FW · 07 / BINDING SPINDLE</span><output aria-live="polite">0 of 12 turns</output></header>
    <svg viewBox="0 0 380 174" aria-hidden="true"><defs><linearGradient id="shaft" x1=".2" y1="0" x2=".2" y2="1"><stop stop-color="#7b393e"/><stop offset=".3" stop-color="#b96751"/><stop offset=".52" stop-color="#551c2e"/><stop offset="1" stop-color="#391626"/></linearGradient><linearGradient id="metal" x2=".4" y2="1"><stop stop-color="#41373e"/><stop offset=".23" stop-color="#c3a274"/><stop offset=".35" stop-color="#60504a"/><stop offset=".59" stop-color="#e2c38f"/><stop offset="1" stop-color="#56343d"/></linearGradient><pattern id="cross" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0l9 9m0-9-9 9" stroke="#ddaa6f33" stroke-width=".5"/></pattern></defs>
    <rect width="380" height="174" fill="#302332"/><rect x="15" y="15" width="350" height="144" rx="16" fill="url(#cross)" stroke="#ad86667a"/>
    <path d="M34 65 74 53H313L345 67V113l-32 12H74L34 111Z" fill="url(#shaft)" stroke="#cc9772"/>
    <rect x="76" y="56" width="235" height="65" rx="9" fill="#563540" stroke="#c8896d"/><path d="M78 70h231m-225 45h218" stroke="#eaa57c61"/>
    <path d="M52 60 83 49v80l-31-12Zm252-11 27 15v48l-27 17Z" fill="url(#metal)" stroke="#b88a63"/>
    <g>${winds}</g><g class="guide"><path d="M104 42v-13H93m11 14L91 57v58" stroke="#e6ba80" stroke-width="1.2" fill="none"/><path d="m98 134 6-8 6 8Z" fill="#f2ca9d"/></g></svg>
    <div class="buttons"><button type="button" class="minus">Unwind one turn</button><button type="button" class="plus">Wind one turn</button></div></section>`;
    this.#plate=root.querySelector('section');this.#output=root.querySelector('output');this.#rewind=root.querySelector('.minus');this.#wind=root.querySelector('.plus');
    this.#rewind.addEventListener('click',()=>this.#turn(-1));this.#wind.addEventListener('click',()=>this.#turn(1));
  }
  connectedCallback(){this.value=this.getAttribute('value')??this.#turns;}
  get value(){return this.#turns;}
  set value(raw){const n=Number(raw);if(!Number.isFinite(n))return;this.#turns=Math.round(Math.min(12,Math.max(0,n)));
    this.#plate.style.setProperty('--turns',String(this.#turns));this.#output.value=this.#turns+' of 12 turns';
    this.#rewind.setAttribute('aria-disabled',String(this.#turns===0));this.#wind.setAttribute('aria-disabled',String(this.#turns===12));
    for(const line of this.#plate.querySelectorAll('.wind'))line.toggleAttribute('data-set',Number(line.dataset.turn)<=this.#turns);
  }
  #turn(delta){const old=this.value;this.value+=delta;if(old!==this.value)this.dispatchEvent(new CustomEvent('foldwater-change',{detail:{value:this.value},bubbles:true,composed:true}));}
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterFerruleWind);
