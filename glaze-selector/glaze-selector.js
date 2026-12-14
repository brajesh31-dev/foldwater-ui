const tag='foldwater-glaze-selector';
const glazes = new Map([['vermilion',['#d88959','#a03542','#501f29']],['copper',['#dea566','#987440','#463222']],['jade',['#c1cd88','#49836e','#183e38']],['ink',['#bca2b8','#514e70','#24273b']]]);
export class FoldwaterGlazeSelector extends HTMLElement {
  #value='jade';#list;#section;#output;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    const grooves=Array.from({length:12},(_,i)=>'<path d="M'+(56+i*22)+' 32q'+(24-i%4*15)+' 54 '+(i%3*9-16)+' 110"/>').join('');
    const options=[...glazes.keys()].map(n=>'<label><input name="glaze" type="radio" value="'+n+'">'+n+'</label>').join('');
    root.innerHTML=`<style>
    :host{display:block;font:15px system-ui,sans-serif;color:#f7ecd2}section{background:linear-gradient(148deg,#65583f,#303a37 51%,#1e3132);border:1px solid #ac9871;border-radius:20px;padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #49473a,inset 0 0 0 6px #a59676,0 16px 38px #1523277c}header{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap;color:#f3dcae;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{display:block;width:100%;margin:12px 0;border:1px solid #d6c2848f;border-radius:12px;background:#2e382e}
    .stop-a{stop-color:var(--a,#c1cd88)}.stop-b{stop-color:var(--b,#49836e)}.stop-c{stop-color:var(--c,#183e38)}stop{transition:stop-color .6s ease}.specular{transition:transform .58s cubic-bezier(.12,.58,.21,1.15);transform:translateX(calc(var(--glaze,2)*12px - 20px));transform-origin:center}
    fieldset{border:0;margin:0;padding:0}legend{font-weight:650;margin-bottom:7px}.choices{display:flex;gap:6px;flex-wrap:wrap}label{min-height:44px;display:flex;align-items:center;gap:5px;padding:0 8px;border:1px solid #ad9f79;border-radius:8px;text-transform:capitalize;cursor:pointer}label:has(:checked){background:#e2c994;color:#172a23}input{margin:0;accent-color:#6c5030}label:has(:focus-visible){outline:2px solid white;outline-offset:3px}@media(prefers-reduced-motion:reduce){stop,.specular{transition:none}}</style>
    <section><header><span>FW · 08 / GLAZE WINDOW</span><output aria-hidden="true">JADE</output></header>
    <svg viewBox="0 0 380 174" aria-hidden="true"><defs>
    <linearGradient id="coat" x2=".9" y2="1"><stop class="stop-a"/><stop class="stop-b" offset=".4"/><stop class="stop-c" offset="1"/></linearGradient>
    <linearGradient id="spark" x2="1" y2=".4"><stop stop-color="#fff0ca" stop-opacity="0"/><stop offset=".48" stop-color="#fff7e0" stop-opacity=".8"/><stop offset=".71" stop-color="#fff7e0" stop-opacity=".13"/><stop offset="1" stop-color="#fff2d6" stop-opacity="0"/></linearGradient>
    <pattern id="etch" width="6" height="7" patternUnits="userSpaceOnUse"><path d="M0 1h6m-4 2h4m-6 3h6" stroke="#e0c48942" stroke-width=".45"/></pattern>
    <clipPath id="tile"><path d="M55 38 75 27 303 31 328 58 317 134 294 148 70 143 51 126Z"/></clipPath></defs>
    <rect width="380" height="174" fill="#273331"/><rect x="23" y="19" width="333" height="136" rx="16" fill="url(#etch)" stroke="#c0aa797c"/>
    <g clip-path="url(#tile)"><rect width="380" height="174" fill="url(#coat)"/><g fill="none" stroke="#f5e9c24a" stroke-width=".7">${grooves}</g>
    <path class="specular" d="M-8 133 111 27h63L70 152Zm84 19L172 26h14l-79 126Z" fill="url(#spark)"/></g>
    <path d="M55 38 75 27 303 31 328 58 317 134 294 148 70 143 51 126Z" fill="none" stroke="#e8cea690" stroke-width="1.45"/>
    <path d="m75 30-17 9-4 84m252 15-13 8-222-6" fill="none" stroke="#f2ddb08c" stroke-width=".85"/></svg>
    <fieldset><legend>Choose a glaze</legend><div class="choices">${options}</div></fieldset></section>`;
    this.#section=root.querySelector('section');this.#output=root.querySelector('output');this.#list=[...root.querySelectorAll('input')];
    for(const input of this.#list)input.addEventListener('change',()=>{if(input.checked){this.value=input.value;this.dispatchEvent(new CustomEvent('foldwater-change',{detail:{value:this.value},bubbles:true,composed:true}));}});
  }
  connectedCallback(){this.value=this.getAttribute('value')??this.#value;if(!this.#list.some(i=>i.checked))this.value='jade';}
  get value(){return this.#value;}
  set value(value){const colors=glazes.get(value);if(!colors)return;this.#value=value;this.#output.value=value.toUpperCase();this.#section.style.setProperty('--glaze',String([...glazes.keys()].indexOf(value)));
    ['a','b','c'].forEach((stop,i)=>this.#section.style.setProperty('--'+stop,colors[i]));for(const input of this.#list)input.checked=input.value===value;
  }
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterGlazeSelector);
