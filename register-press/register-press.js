const tag='foldwater-register-press';
export class FoldwaterRegisterPress extends HTMLElement {
  #x=-3;#y=4;#raw=[];#frame;#output;#cycle=0;#motion;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
    const floral='M189 39C204 51 206 65 195 78C218 64 230 74 243 90C227 102 218 107 198 101C208 117 204 131 189 146C176 132 171 120 180 103C158 110 145 104 136 89C149 72 160 67 181 78C173 63 176 50 189 39Z';
    root.innerHTML=`<style>
    :host{display:block;color:#f6e8e7;font:15px system-ui,sans-serif}section{background:linear-gradient(148deg,#6f5142,#373342 53%,#1d303a);border:1px solid #a88a72;border-radius:20px;padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #4a3d3c,inset 0 0 0 6px #af8f71,0 17px 40px #141f246b}header{display:flex;gap:.5rem;justify-content:space-between;flex-wrap:wrap;color:#f5c4aa;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{display:block;width:100%;margin:12px 0;border:1px solid #f9dab582;border-radius:12px;background:#d9c7a1}
    .impression{opacity:0;transition:opacity .25s}.cast{opacity:.18;transform-origin:189px 91px}.carriage{transform:translateY(-41px)}.handle{transform-origin:257px 39px}.spring{transform-origin:260px 55px}.stroke{opacity:0}.hotspot{opacity:0}.stamp-halo{transform-origin:189px 91px;opacity:0}
    [data-phase=pressing] .carriage{animation:carriage 740ms cubic-bezier(.26,.68,.39,1) both}[data-phase=pressing] .handle{animation:handle 740ms both}[data-phase=pressing] .spring{animation:spring 740ms both}[data-phase=pressing] .cast{animation:cast 740ms both}[data-phase=pressing] .stamp-halo{animation:halo 740ms ease-out both}
    [data-phase=pressing] .shift{transition:none;animation:register 740ms cubic-bezier(.22,.58,.31,1) both}[data-phase=pressing] .stroke,[data-phase=pressing] .hotspot{animation:contact 740ms both}[data-phase=pressing] .register{animation:witness 740ms both}[data-phase=locked] .impression{opacity:.82}[data-phase=locked] .status{color:#bbf3cb}
    @keyframes carriage{0%,18%{transform:translateY(-41px)}40%{transform:translateY(-21px)}57%,66%{transform:translateY(0)}73%{transform:translateY(-25px)}81%{transform:translateY(-47px)}91%{transform:translateY(-37px)}100%{transform:translateY(-41px)}}
    @keyframes handle{0%{transform:rotate(-9deg)}24%{transform:rotate(11deg)}54%,64%{transform:rotate(27deg)}75%{transform:rotate(-14deg)}86%{transform:rotate(1deg)}100%{transform:rotate(0)}}
    @keyframes spring{0%,19%,100%{transform:scaleY(1)}48%,63%{transform:scaleY(.55)}76%{transform:scaleY(1.12)}86%{transform:scaleY(.92)}}
    @keyframes cast{0%,18%,100%{opacity:.18;transform:scale(1)}56%,65%{opacity:.49;transform:scale(.82,.53)}82%{opacity:.1;transform:scale(1.09,1.08)}}
    @keyframes register{0%,24%{transform:translate(calc(var(--start-x,0)*2.1px),calc(var(--start-y,0)*2.1px))}49%{transform:translate(calc(var(--start-x,0)*-.36px),calc(var(--start-y,0)*-.36px))}59%,100%{transform:translate(0,0)}}
    @keyframes contact{0%,54%,89%,100%{opacity:0}60%,67%{opacity:.98}}
    @keyframes witness{0%,54%{stroke:#6b5036}61%,68%{stroke:#fff6b2;stroke-width:2.3}81%,100%{stroke:#b9f5cf;stroke-width:2}}
    @keyframes halo{0%,57%{opacity:0;transform:scale(.75)}64%{opacity:.74;transform:scale(.89)}100%{opacity:0;transform:scale(1.24)}}
    .shift{transform:translate(calc(var(--x,-3)*2.1px),calc(var(--y,4)*2.1px));transition:transform 390ms cubic-bezier(.1,.62,.24,1.22)}[data-aligned]:not([data-phase=pressing]) .register{stroke:#b9f5cf;stroke-width:2}.register{transition:stroke .25s}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:0 18px}label{display:block;font-weight:650}input{height:44px;width:100%;margin:0;accent-color:#f3c7a8}button{font:650 1rem system-ui,sans-serif;min-height:44px;background:#534356;color:#ffedea;border:1px solid #e4b494;border-radius:8px;padding:0 12px;cursor:pointer}input:focus-visible,button:focus-visible{outline:2px solid white;outline-offset:3px}@media(prefers-reduced-motion:reduce){.shift,.register,.impression{transition:none}[data-phase=pressing] *{animation:none!important}}</style>
    <section><header><span>FW · 05 / TWO-INK REGISTER</span><output aria-hidden="true">X −3 · Y +4</output></header>
    <svg viewBox="0 0 380 184" aria-hidden="true"><defs><pattern id="fiber" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M1 0l7 2M0 4l6 2" stroke="#80633351" stroke-width=".7"/></pattern><radialGradient id="stock"><stop stop-color="#ffeece"/><stop offset="1" stop-color="#b7a276"/></radialGradient><linearGradient id="press-metal" x2=".3" y2="1"><stop stop-color="#eed1a5"/><stop offset=".24" stop-color="#a88663"/><stop offset=".33" stop-color="#514648"/><stop offset=".64" stop-color="#a48b78"/><stop offset="1" stop-color="#423b43"/></linearGradient><linearGradient id="press-dark"><stop stop-color="#362f3b"/><stop offset=".5" stop-color="#68564a"/><stop offset="1" stop-color="#382e3e"/></linearGradient><radialGradient id="press-cast"><stop stop-color="#311933"/><stop offset="1" stop-color="#49283d" stop-opacity="0"/></radialGradient><radialGradient id="contact-light"><stop stop-color="#fff9bc" stop-opacity=".95"/><stop offset=".55" stop-color="#f8bb65" stop-opacity=".35"/><stop offset="1" stop-color="#f8ad64" stop-opacity="0"/></radialGradient></defs>
    <rect width="380" height="184" fill="url(#stock)"/><rect width="380" height="184" fill="url(#fiber)"/><path d="M26 30h328v124H26Z" fill="none" stroke="#746241" stroke-dasharray="3 5"/>
    <ellipse class="cast" cx="189" cy="92" rx="105" ry="57" fill="url(#press-cast)"/><path d="${floral}" fill="#337279" stroke="#224e52" stroke-width="1" transform="rotate(3 189 92)"/>
    <g class="shift"><path d="${floral}" fill="#cf5350a8" stroke="#7f2b38" stroke-width="1.5"/><path d="M189 47v88m-43-46h84m-71-34 60 69m2-70-63 73" stroke="#e7af9189" fill="none"/><circle cx="189" cy="90" r="8" fill="#e5ba74" stroke="#672834"/></g>
    <circle class="stamp-halo" cx="189" cy="90" r="59" fill="none" stroke="#fff0ad" stroke-width="1.7"/><ellipse class="hotspot" cx="189" cy="92" rx="96" ry="16" fill="url(#contact-light)"/><g class="impression"><path d="${floral}" fill="none" stroke="#552b38" stroke-width="2.3"/><path d="${floral}" fill="none" stroke="#f8d195" stroke-width="1" transform="translate(0 -1)"/><circle cx="189" cy="90" r="5" fill="#9e533c" stroke="#f1cb91"/></g>
    <g fill="url(#press-dark)" stroke="#aa8c65"><path d="M91 29h15v114H91zM274 29h15v114h-15z"/><path d="M84 24h28v13H84zM267 24h28v13h-28z" fill="url(#press-metal)"/></g><path d="M95 43v89m183-89v89" stroke="#edcb9b67" stroke-width="1.2"/>
    <g class="handle"><path d="M250 41l56-19 5 9-57 19Z" fill="url(#press-metal)" stroke="#6d5548"/><rect x="299" y="17" width="30" height="16" rx="8" fill="#984e45" stroke="#cb9074"/></g>
    <g class="spring" fill="none" stroke="#624936" stroke-width="1.8"><path d="M260 43l-6 6 12 5-12 5 12 5-12 5 6 4"/></g>
    <g class="carriage"><path d="M84 73h213v15H84z" fill="url(#press-metal)" stroke="#594235"/><path d="M98 76h185m-189 8h196" fill="none" stroke="#f3d9a389"/><path d="M150 87h75l-5 7h-66z" fill="#534853" stroke="#927758"/><path class="stroke" d="M112 94h149" stroke="#fff7ae" stroke-width="2.4"/></g>
    <path class="register" d="M89 66V41h28m148 0h28v25M89 118v24h28m148 0h28v-24" fill="none" stroke="#6b5036" stroke-width="1.1"/>
    <path d="M42 89h20m-10-10v20m266-10h20m-10-10v20" stroke="#645337" stroke-width="1"/></svg>
    <div class="fields"><label>Horizontal offset<input data-axis="x" type="range" min="-12" max="12" step="1" value="-3"></label><label>Vertical offset<input data-axis="y" type="range" min="-12" max="12" step="1" value="4"></label></div><button type="button">Align both plates</button> <span class="status" aria-live="polite">Ready to register</span></section>`;
    this.#raw=[...root.querySelectorAll('input')];this.#frame=root.querySelector('section');this.#output=root.querySelector('output');
    const emit=()=>this.dispatchEvent(new CustomEvent('foldwater-input',{detail:this.value,bubbles:true,composed:true}));
    this.#raw.forEach(input=>input.addEventListener('input',()=>{this.value={...this.value,[input.dataset.axis]:input.value};emit();}));
    root.querySelector('button').addEventListener('click',()=>{
      const initial=this.value;
      this.value={x:0,y:0};
      this.#frame.style.setProperty('--start-x',String(initial.x));
      this.#frame.style.setProperty('--start-y',String(initial.y));
      // Read once so rapid repeated presses restart from the first frame.
      this.#frame.getBoundingClientRect();
      if(this.#motion.matches)this.#setPhase('locked');
      else {
        this.#setPhase('pressing');
        this.#cycle=setTimeout(()=>{this.#cycle=0;this.#setPhase('locked');},740);
      }
      emit();
    });
  }
  connectedCallback(){this.value={x:this.getAttribute('x')??this.#x,y:this.getAttribute('y')??this.#y};}
  disconnectedCallback(){clearTimeout(this.#cycle);this.#cycle=0;this.#setPhase('ready');}
  #setPhase(phase){
    this.#frame.dataset.phase=phase;
    const status=this.#frame.querySelector('.status');
    const label={ready:'Ready to register',pressing:'Plates closing',locked:'Ink registered'}[phase];
    if(status.textContent!==label)status.textContent=label;
  }
  get value(){return {x:this.#x,y:this.#y};}
  set value(point){if(!point||typeof point!=='object')return;
    clearTimeout(this.#cycle);this.#cycle=0;this.#setPhase('ready');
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
