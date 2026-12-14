const tag='foldwater-ferrule-wind';
export class FoldwaterFerruleWind extends HTMLElement {
  #turns=0;#plate;#output;#rewind;#wind;#cycle=0;#motion;
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
    const winds=Array.from({length:12},(_,i)=>'<path class="wind" data-turn="'+(i+1)+'" d="M'+(108+i*15)+' 57l12 61m-7-63 12 62"/>').join('');
    root.innerHTML=`<style>
    :host{display:block;font:15px system-ui,sans-serif;color:#ebdfd8}section{background:linear-gradient(150deg,#5b4344,#3b323b 47%,#392a38);border:1px solid #9b7778;border-radius:20px;padding:clamp(17px,4vw,32px);box-shadow:inset 0 0 0 5px #51353e,inset 0 0 0 6px #aa7773,0 16px 38px #251b286e}header{display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap;color:#edbfa6;font:750 12px ui-monospace,monospace;letter-spacing:.12em}svg{display:block;width:100%;margin:12px 0;border-radius:11px;border:1px solid #da9c886e;background:#231a24}.wind{stroke:url(#gold-thread);stroke-width:1.25;stroke-dasharray:70;stroke-dashoffset:70;opacity:.21;transition:stroke-dashoffset 530ms cubic-bezier(.17,.47,.19,1),opacity .32s}.wind[data-set]{stroke-dashoffset:0;opacity:1}.guide{transform:translateX(calc(var(--turns,0)*14.5px));transition:transform 370ms cubic-bezier(.14,.67,.21,1.24)}.ratchet{transform-origin:69px 88px;transform:rotate(calc(var(--turns,0)*18deg))}.pawl{transform-origin:42px 46px}.tension{transform-origin:104px 45px}.band-light{opacity:.31}.clamp-glow{opacity:0}.shade{opacity:.27}
    [data-phase=engaging] .guide{transition:none;animation:feed 670ms both}[data-phase=engaging] .ratchet{animation:ratchet 670ms both}[data-phase=engaging] .pawl{animation:pawl 670ms both}
    [data-phase=engaging] .tension{animation:tension 670ms both}[data-phase=engaging] .band-light{animation:light 670ms both}[data-phase=engaging] .shade{animation:shade 670ms both}[data-phase=engaging] .clamp-glow{animation:click 670ms both}
    [data-phase=engaging][data-direction=wind] .wind[data-active]{transition:none;animation:wrap 670ms both}
    [data-phase=engaging][data-direction=unwind] .wind[data-active]{transition:none;animation:unwrap 670ms both}
    @keyframes feed{0%,24%{transform:translateX(calc(var(--start,0)*14.5px))}40%{transform:translateX(calc((var(--start,0) + var(--sense,1)*.32)*14.5px))}57%{transform:translateX(calc((var(--turns,0) + var(--sense,1)*.19)*14.5px))}69%{transform:translateX(calc((var(--turns,0) - var(--sense,1)*.11)*14.5px))}81%,100%{transform:translateX(calc(var(--turns,0)*14.5px))}}
    @keyframes ratchet{0%,29%{transform:rotate(calc(var(--start,0)*18deg))}56%{transform:rotate(calc(var(--turns,0)*18deg + var(--sense,1)*6deg))}66%{transform:rotate(calc(var(--turns,0)*18deg - var(--sense,1)*3deg))}81%,100%{transform:rotate(calc(var(--turns,0)*18deg))}}
    @keyframes pawl{0%,100%{transform:rotate(0)}23%{transform:rotate(-15deg)}43%{transform:rotate(-27deg)}55%{transform:rotate(8deg)}68%{transform:rotate(-6deg)}85%{transform:rotate(0)}}
    @keyframes tension{0%,100%{transform:scaleY(1)}31%{transform:scaleY(.73)}52%{transform:scaleY(1.15)}70%{transform:scaleY(.95)}}
    @keyframes light{0%,100%{opacity:.31}49%{opacity:.76}72%{opacity:.44}}
    @keyframes shade{0%,100%{opacity:.27}45%{opacity:.47}72%{opacity:.19}}
    @keyframes click{0%,48%,100%{opacity:0}56%{opacity:.84}74%{opacity:.20}}
    @keyframes wrap{0%,27%{opacity:.20;stroke-dashoffset:70}54%{opacity:.95;stroke-dashoffset:0}62%{opacity:1;stroke-dashoffset:3}78%,100%{opacity:1;stroke-dashoffset:0}}
    @keyframes unwrap{0%,25%{opacity:1;stroke-dashoffset:0}64%{opacity:.37;stroke-dashoffset:57}78%,100%{opacity:.21;stroke-dashoffset:70}}
    .buttons{display:flex;gap:.55rem;flex-wrap:wrap}button{min-height:44px;color:#fae6d7;background:#543d4d;border:1px solid #bc9479;border-radius:8px;padding:0 .7em;font:650 1rem system-ui,sans-serif;cursor:pointer}button[aria-disabled=true]{opacity:.64;cursor:default}button:focus-visible{outline:2px solid white;outline-offset:3px}@media(prefers-reduced-motion:reduce){.wind,.guide{transition:none}[data-phase=engaging] *{animation:none!important}}</style>
    <section><header><span>FW · 07 / BINDING SPINDLE</span><output aria-live="polite">0 of 12 turns</output></header>
    <svg viewBox="0 0 380 174" aria-hidden="true"><defs><linearGradient id="shaft" x1=".2" y1="0" x2=".2" y2="1"><stop stop-color="#7b393e"/><stop offset=".3" stop-color="#b96751"/><stop offset=".52" stop-color="#551c2e"/><stop offset="1" stop-color="#391626"/></linearGradient><linearGradient id="metal" x2=".4" y2="1"><stop stop-color="#41373e"/><stop offset=".23" stop-color="#c3a274"/><stop offset=".35" stop-color="#60504a"/><stop offset=".59" stop-color="#e2c38f"/><stop offset="1" stop-color="#56343d"/></linearGradient><radialGradient id="cap"><stop stop-color="#e8b783"/><stop offset=".41" stop-color="#9a6e61"/><stop offset=".8" stop-color="#4d404a"/><stop offset="1" stop-color="#2b2732"/></radialGradient><linearGradient id="gold-thread"><stop stop-color="#96724a"/><stop offset=".24" stop-color="#edce9c"/><stop offset=".55" stop-color="#c29658"/><stop offset=".82" stop-color="#efcb8d"/><stop offset="1" stop-color="#71503c"/></linearGradient><pattern id="cross" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0l9 9m0-9-9 9" stroke="#ddaa6f33" stroke-width=".5"/></pattern></defs>
    <rect width="380" height="174" fill="#302332"/><rect x="15" y="15" width="350" height="144" rx="16" fill="url(#cross)" stroke="#ad86667a"/>
    <ellipse class="shade" cx="221" cy="129" rx="112" ry="16" fill="#150d21"/><path d="M34 65 74 53H313L345 67V113l-32 12H74L34 111Z" fill="url(#shaft)" stroke="#cc9772"/>
    <rect x="76" y="56" width="235" height="65" rx="9" fill="#563540" stroke="#c8896d"/><path d="M78 70h231m-225 45h218" stroke="#eaa57c61"/>
    <path d="M52 60 83 49v80l-31-12Zm252-11 27 15v48l-27 17Z" fill="url(#metal)" stroke="#b88a63"/>
    <g class="ratchet"><path d="M69 62l5 7 8-4 1 8 8 2-3 7 7 6-6 5 2 8-8 1-1 8-7-3-6 7-5-7-8 4-1-8-8-2 4-7-7-6 6-5-2-8 8-1 1-8 7 3Z" fill="url(#cap)" stroke="#d2a684" stroke-width=".8"/><circle cx="69" cy="88" r="15" fill="none" stroke="#e0bb867c"/><path d="M69 72v32m-16-16h32m-26-10 20 20m1-21-22 22" stroke="#f1cf9388"/><circle cx="69" cy="88" r="5" fill="#3b2c40" stroke="#e2ac78"/></g>
    <g class="pawl"><path d="M43 43l30 27-5 10-31-31Z" fill="url(#metal)" stroke="#d4a182" stroke-width=".8"/><circle cx="41" cy="47" r="5" fill="#977766" stroke="#f0c48d"/></g>
    <ellipse class="clamp-glow" cx="70" cy="70" rx="9" ry="4" fill="#ffe1a9"/>
    <path class="band-light" d="M83 71h216m-213 39h205" stroke="#fff0b6" fill="none" stroke-width=".8"/>
    <g>${winds}</g><g class="guide"><path class="tension" d="M104 42v-13H93m11 14L91 57v58" stroke="#e6ba80" stroke-width="1.2" fill="none"/><path d="m98 134 6-8 6 8Z" fill="#f2ca9d"/></g></svg>
    <div class="buttons"><button type="button" class="minus">Unwind one turn</button><button type="button" class="plus">Wind one turn</button></div></section>`;
    this.#plate=root.querySelector('section');this.#output=root.querySelector('output');this.#rewind=root.querySelector('.minus');this.#wind=root.querySelector('.plus');
    this.#rewind.addEventListener('click',()=>this.#turn(-1));this.#wind.addEventListener('click',()=>this.#turn(1));
  }
  connectedCallback(){this.value=this.getAttribute('value')??this.#turns;}
  disconnectedCallback(){this.#stop();}
  #stop(){
    clearTimeout(this.#cycle);this.#cycle=0;
    this.#plate.removeAttribute('data-phase');
    for(const active of this.#plate.querySelectorAll('[data-active]'))active.removeAttribute('data-active');
  }
  get value(){return this.#turns;}
  set value(raw){const n=Number(raw);if(!Number.isFinite(n))return;this.#stop();this.#turns=Math.round(Math.min(12,Math.max(0,n)));
    this.#plate.style.setProperty('--turns',String(this.#turns));this.#output.value=this.#turns+' of 12 turns';
    this.#rewind.setAttribute('aria-disabled',String(this.#turns===0));this.#wind.setAttribute('aria-disabled',String(this.#turns===12));
    for(const line of this.#plate.querySelectorAll('.wind'))line.toggleAttribute('data-set',Number(line.dataset.turn)<=this.#turns);
  }
  #turn(delta){
    const old=this.value,target=old+delta;
    if(target<0||target>12)return;
    this.value=target;
    if(!this.#motion.matches){
      this.#plate.style.setProperty('--start',String(old));
      this.#plate.style.setProperty('--sense',String(delta));
      this.#plate.dataset.direction=delta>0?'wind':'unwind';
      this.#plate.querySelector('[data-turn="'+Math.max(old,target)+'"]').setAttribute('data-active','');
      this.#plate.getBoundingClientRect();
      this.#plate.dataset.phase='engaging';
      this.#cycle=setTimeout(()=>this.#stop(),670);
    }
    this.dispatchEvent(new CustomEvent('foldwater-change',{detail:{value:this.value},bubbles:true,composed:true}));
  }
}
if(!customElements.get(tag))customElements.define(tag,FoldwaterFerruleWind);
