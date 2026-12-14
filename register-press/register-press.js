const tag='foldwater-register-press';
export class FoldwaterRegisterPress extends HTMLElement {
  #x=-3;#y=4;#raw=[];#frame;#output;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    const floral='M189 39C204 51 206 65 195 78C218 64 230 74 243 90C227 102 218 107 198 101C208 117 204 131 189 146C176 132 171 120 180 103C158 110 145 104 136 89C149 72 160 67 181 78C173 63 176 50 189 39Z';
    root.innerHTML=`<style>
    :host{display:block;color:#f6e8e7;font:15px system-ui,sans-serif}section{background:linear-gradient(148deg,#6f5142,#373342 53%,#1d303a);border:1px solid #a88a72;border-radius:20px;padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #4a3d3c,inset 0 0 0 6px #af8f71,0 17px 40px #141f246b}header{display:flex;gap:.5rem;justify-content:space-between;flex-wrap:wrap;color:#f5c4aa;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{display:block;width:100%;margin:12px 0;border:1px solid #f9dab582;border-radius:12px;background:#d9c7a1}
    .shift{transform:translate(calc(var(--x,-3)*2.1px),calc(var(--y,4)*2.1px));transition:transform 390ms cubic-bezier(.1,.62,.24,1.22)}[data-aligned] .register{stroke:#b9f5cf;stroke-width:2}.register{transition:stroke .25s}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:0 18px}label{display:block;font-weight:650}input{height:44px;width:100%;margin:0;accent-color:#f3c7a8}button{font:650 1rem system-ui,sans-serif;min-height:44px;background:#534356;color:#ffedea;border:1px solid #e4b494;border-radius:8px;padding:0 12px;cursor:pointer}input:focus-visible,button:focus-visible{outline:2px solid white;outline-offset:3px}@media(prefers-reduced-motion:reduce){.shift,.register{transition:none}}</style>
    <section><header><span>FW · 05 / TWO-INK REGISTER</span><output aria-hidden="true">X −3 · Y +4</output></header>
    <svg viewBox="0 0 380 184" aria-hidden="true"><defs><pattern id="fiber" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M1 0l7 2M0 4l6 2" stroke="#80633351" stroke-width=".7"/></pattern><radialGradient id="stock"><stop stop-color="#ffeece"/><stop offset="1" stop-color="#b7a276"/></radialGradient></defs>
    <rect width="380" height="184" fill="url(#stock)"/><rect width="380" height="184" fill="url(#fiber)"/><path d="M26 30h328v124H26Z" fill="none" stroke="#746241" stroke-dasharray="3 5"/>
    <path d="${floral}" fill="#337279" stroke="#224e52" stroke-width="1" transform="rotate(3 189 92)"/>
    <g class="shift"><path d="${floral}" fill="#cf5350a8" stroke="#7f2b38" stroke-width="1.5"/><path d="M189 47v88m-43-46h84m-71-34 60 69m2-70-63 73" stroke="#e7af9189" fill="none"/><circle cx="189" cy="90" r="8" fill="#e5ba74" stroke="#672834"/></g>
    <path class="register" d="M89 66V41h28m148 0h28v25M89 118v24h28m148 0h28v-24" fill="none" stroke="#6b5036" stroke-width="1.1"/>
    <path d="M42 89h20m-10-10v20m266-10h20m-10-10v20" stroke="#645337" stroke-width="1"/></svg>
    <div class="fields"><label>Horizontal offset<input data-axis="x" type="range" min="-12" max="12" step="1" value="-3"></label><label>Vertical offset<input data-axis="y" type="range" min="-12" max="12" step="1" value="4"></label></div><button type="button">Align both plates</button></section>`;
    this.#raw=[...root.querySelectorAll('input')];this.#frame=root.querySelector('section');this.#output=root.querySelector('output');
    const emit=()=>this.dispatchEvent(new CustomEvent('foldwater-input',{detail:this.value,bubbles:true,composed:true}));
    this.#raw.forEach(input=>input.addEventListener('input',()=>{this.value={...this.value,[input.dataset.axis]:input.value};emit();}));
    root.querySelector('button').addEventListener('click',()=>{this.value={x:0,y:0};emit();});
  }
  connectedCallback(){this.value={x:this.getAttribute('x')??this.#x,y:this.getAttribute('y')??this.#y};}
  get value(){return {x:this.#x,y:this.#y};}
  set value(point){if(!point||typeof point!=='object')return;
    const snap=(n,old)=>Number.isFinite(Number(n))?Math.round(Math.min(12,Math.max(-12,Number(n)))):old;
    this.#x=snap(point.x,this.#x);this.#y=snap(point.y,this.#y);
    for(const [input,value] of [[this.#raw[0],this.#x],[this.#raw[1],this.#y]]){
      input.value=String(value);input.setAttribute('aria-valuetext',value+' millimeters');this.#frame.style.setProperty('--'+input.dataset.axis,String(value));
    }
    this.#frame.toggleAttribute('data-aligned',this.#x===0&&this.#y===0);
    const signed=n=>n>0?'+'+n:n<0?'−'+(-n):'0';this.#output.value='X '+signed(this.#x)+' · Y '+signed(this.#y);
  }
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterRegisterPress);
