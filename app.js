const list = document.getElementById('items');
const search = document.getElementById('search');
const network = document.getElementById('network');
function showNetwork(){network.textContent = navigator.onLine ? '🟢 Uko online — unaweza kupata matangazo mapya.' : '🟠 Uko offline — soma maudhui yaliyohifadhiwa au kupakuliwa.';}
function render(){
  const q = search.value.trim().toLowerCase();
  const data = (window.THE_TEACHA_ITEMS || []).filter(x => [x.title,x.category,x.level,x.description].join(' ').toLowerCase().includes(q));
  list.innerHTML = '';
  if(!data.length){list.innerHTML='<div class="empty">Hakuna matokeo yaliyopatikana.</div>';return;}
  data.forEach(x=>{
    const card=document.createElement('article'); card.className='item';
    const h=document.createElement('h3'); h.textContent=x.title || 'Bila kichwa';
    const m=document.createElement('div'); m.className='meta'; m.textContent=[x.category,x.level,x.date].filter(Boolean).join(' • ');
    const p=document.createElement('p'); p.textContent=x.description || '';
    card.append(h,m,p);
    if(x.pdf){
      const a=document.createElement('a'); a.className='download'; a.href=x.pdf; a.textContent='Pakua / Fungua PDF'; a.setAttribute('download','');
      card.append(a);
    }
    list.append(card);
  });
}
search.addEventListener('input',render);
window.addEventListener('online',showNetwork); window.addEventListener('offline',showNetwork);
showNetwork(); render();
if ('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
