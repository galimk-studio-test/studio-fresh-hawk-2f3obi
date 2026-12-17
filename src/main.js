import './styles.css';
/** @param {string} id @returns {HTMLElement} */
const el=id=>document.getElementById(id);
/** @param {'loading'|'empty'|'error'|'data'} state */
function showState(state){document.querySelectorAll('.state').forEach(p=>p.classList.toggle('is-visible',p.dataset.state===state));}
showState('loading');
let h=0,t=0,history=[];
function draw(){const n=h+t,last=history.at(-1);el('heads').textContent=String(h);el('tails').textContent=String(t);el('total').textContent=`${n} ${n===1?'FLIP':'FLIPS'}`;el('face').textContent=last||'H';el('coin').setAttribute('aria-label',`Coin showing ${last==='T'?'tails':'heads'}`);el('outcome').textContent=n?(last==='H'?'Heads':'Tails'):'Ready to flip';el('ratio').style.width=`${n?100*h/n:0}%`;el('split').textContent=n?`${Math.round(100*h/n)}% heads · ${100-Math.round(100*h/n)}% tails`:'Flip to see your split';el('history').replaceChildren(...Array.from({length:8},(_,i)=>{const s=document.createElement('span');s.textContent=history[i]||'·';s.className=history[i]||'';return s;}));el('reset').disabled=!n;}
/** @param {number} count */
function flip(count){try{const bits=crypto.getRandomValues(new Uint8Array(count));for(const bit of bits){const heads=bit%2===0;heads?h++:t++;history.push(heads?'H':'T');}history=history.slice(-8);showState('data');draw();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el('coin').animate([{transform:'rotateY(0)'},{transform:'rotateY(360deg)'}],{duration:420,easing:'ease-out'});el('announce').textContent=`${el('outcome').textContent}. Session: ${h} heads and ${t} tails.`;}catch{showState('error');}}
el('flip').addEventListener('click',()=>flip(1));el('batch').addEventListener('click',()=>flip(10));el('begin').addEventListener('click',()=>flip(1));el('retry').addEventListener('click',()=>flip(1));el('reset').addEventListener('click',()=>{h=t=0;history=[];draw();el('announce').textContent='Session reset.';el('flip').focus();});
function theme(){draw();}matchMedia('(prefers-color-scheme: dark)').addEventListener('change',theme);new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
// This local probability experiment has no instrument, contact, or portfolio context.
draw();showState('data');