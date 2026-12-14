'use strict';
const menu=document.querySelector('.menu'), nav=document.querySelector('#navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
 document.querySelectorAll('.course').forEach(c=>{c.hidden=btn.dataset.filter!=='all'&&c.dataset.track!==btn.dataset.filter;});
}));
document.querySelectorAll('[data-answer]').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('[data-answer]').forEach(b=>b.classList.remove('correct','wrong'));
 const correct=btn.dataset.answer==='correct';
 btn.classList.add(correct?'correct':'wrong');
 document.querySelector('#quiz-feedback').textContent=correct?'Correct! A share represents an ownership interest in a company. Its value and returns are not guaranteed.':'Not quite. A share represents part ownership in a company. Try again.';
}));
document.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.style.objectFit='contain';img.style.padding='18px';}));
