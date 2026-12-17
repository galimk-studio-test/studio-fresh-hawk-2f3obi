import './styles.css';
const $ = id => document.getElementById(id);
let heads=0,tails=0,last='',streak=0,spin;
/** @param {'empty'|'data'|'error'} state */
function showState(state){for(const el of document.querySelectorAll('[data-state]'))el.classList.toggle('is-visible',el.dataset.state===state)}
showState('empty');
const coin=document.querySelector('.coin');
function repaint(){coin.style.backgroundColor=getComputedStyle(document.documentElement).getPropertyValue(last==='Tails'?'--brand-pink-red':'--brand-orange')}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',repaint);new MutationObserver(repaint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});repaint();
/** @param {number} n */
function flip(n){try{const bits=crypto.getRandomValues(new Uint8Array(n));for(const b of bits){const side=(b&1)?'Heads':'Tails';side==='Heads'?heads++:tails++;streak=last===side?streak+1:1;last=side} $('outcome').textContent=last+'!';$('score').textContent=`Heads ${heads}  /  Tails ${tails}`;$('run').textContent=`${heads+tails} flips · ${streak} ${last.toLowerCase()} in a row`;showState('data');repaint();spin?.cancel();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)spin=coin.animate([{transform:'rotate(-12deg) rotateY(0deg)'},{transform:'translateY(-8%) rotate(8deg) rotateY(160deg)',offset:0.45},{transform:'rotate(-12deg) rotateY(360deg)'}],{duration:430,easing:'ease-out'})}catch{showState('error');$('score').textContent='Could not flip. Give it another spin.'}}
$('flip').addEventListener('click',()=>flip(1));$('batch').addEventListener('click',()=>flip(10));$('reset').addEventListener('click',()=>{heads=tails=streak=0;last='';spin?.cancel();showState('empty');$('score').textContent='One coin. Two sides. Your move.';$('run').textContent='';repaint()});
// Coin outcomes are local simulations, not FDC3 instruments or portfolio entities.
