const tag='foldwater-ripple-trim';
export class FoldwaterRippleTrim extends HTMLElement {
  #index=0; #fields; #panel; #output; #ripple;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    const lines=Array.from({length:17},(_,i)=>'<path d="M6 '+(24+7*i)+' C117 '+(3+9*i)+',209 '+(35+6*i)+',380 '+(7+8*i)+'"/>').join('');
    const rings=Array.from({length:9},(_,i)=>'<ellipse cx="190" cy="86" rx="'+(19+16*i)+'" ry="'+(7+6*i)+'"/>').join('');
    root.innerHTML=`<style>
      :host{display:block;font:15px system-ui,sans-serif;color:#e8f1dc}section{background:linear-gradient(150deg,#414434,#14272b 59%,#0f252a);border:1px solid #657866;border-radius:20px;padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #303e34,inset 0 0 0 6px #748275,0 18px 44px #0c1c2180}header{display:flex;flex-wrap:wrap;gap:.4em;justify-content:space-between;color:#c2eccd;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{display:block;width:100%;margin:12px 0 16px;border-radius:12px;border:1px solid #9ba98b60;background:#172d32}
      .flow{transform:skewY(calc(var(--dir,0)*10deg));transform-origin:center;transition:transform .55s cubic-bezier(.15,.55,.24,1.22)}.rings{transform-origin:190px 86px;transform:translateX(calc(var(--dir,0)*50px));transition:transform .6s cubic-bezier(.16,.67,.26,1.14)}
      .wake-pulse{animation:wake 620ms cubic-bezier(.16,.65,.3,1) both;transform-origin:190px 86px;fill:none;stroke:#d3ffd9;stroke-width:1.4}@keyframes wake{from{transform:scale(.35);opacity:.95}to{transform:scale(3);opacity:0}}
      fieldset{border:0;padding:0;margin:0}legend{font-weight:650;margin-bottom:8px}.choices{display:flex;gap:6px;flex-wrap:wrap}label{min-height:44px;display:flex;gap:5px;align-items:center;color:#e0ead3;border:1px solid #7a9a85;padding:0 9px;border-radius:8px;cursor:pointer}label:has(:checked){background:#91c6a6;color:#0c2927}input{margin:0;accent-color:#385c46}label:has(:focus-visible){outline:2px solid #fff;outline-offset:3px}
      @media(prefers-reduced-motion:reduce){.flow,.rings{transition:none}.wake-pulse{animation:none;opacity:.53}}
    </style><section><header><span>FW · 02 / FLOW DIVIDER</span><output aria-hidden="true">STILL</output></header><svg viewBox="0 0 380 164" aria-hidden="true"><defs>
      <radialGradient id="pool"><stop stop-color="#4c8076"/><stop offset=".56" stop-color="#1c4845"/><stop offset="1" stop-color="#172933"/></radialGradient>
      <linearGradient id="pen"><stop stop-color="#acbb76"/><stop offset=".46" stop-color="#e8d68e"/><stop offset=".61" stop-color="#976749"/><stop offset="1" stop-color="#314135"/></linearGradient>
      <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h16v16" stroke="#d2dfbc25" fill="none" stroke-width=".5"/></pattern>
      </defs><rect width="380" height="164" fill="url(#pool)"/><rect width="380" height="164" fill="url(#grid)"/>
      <g class="flow" fill="none" stroke="#aac2a958" stroke-width=".75">${lines}</g><g class="rings" fill="none" stroke="#d4f5d57b" stroke-width=".8">${rings}<ellipse class="pulse" cx="190" cy="86" rx="37" ry="12" opacity="0"/><path d="M190 41 211 80 190 120 167 80Z" fill="url(#pen)" stroke="#e6e1ab"/><path d="M190 43 193 79 190 117 188 79Z" fill="#e6f3a97d"/></g></svg>
      <fieldset><legend>Trim the flow divider</legend><div class="choices"><label><input type="radio" name="flow" value="-1">Left bank</label><label><input type="radio" name="flow" value="0" checked>Still</label><label><input type="radio" name="flow" value="1">Right bank</label></div></fieldset></section>`;
    this.#fields=[...root.querySelectorAll('input')];this.#panel=root.querySelector('section');this.#output=root.querySelector('output');this.#ripple=root.querySelector('.pulse');
    for(const field of this.#fields)field.addEventListener('change',()=>{
      if(!field.checked)return;
      this.value=field.value;
      this.#ripple.classList.remove('wake-pulse');
      this.#ripple.getBoundingClientRect();
      this.#ripple.classList.add('wake-pulse');
      this.dispatchEvent(new CustomEvent('foldwater-change',{detail:{value:this.value},bubbles:true,composed:true}));
    });
  }
  connectedCallback(){this.value=this.getAttribute('value')??this.#index;}
  get value(){return this.#index;}
  set value(value){
    const n=Number(value);if(![-1,0,1].includes(n))return;
    this.#index=n;for(const input of this.#fields) input.checked=Number(input.value)===n;
    this.#panel.style.setProperty('--dir',String(n));
    this.#output.value=['LEFT BANK','STILL','RIGHT BANK'][n+1];
  }
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterRippleTrim);
