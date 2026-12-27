
const $$=q=>document.querySelectorAll(q);
$$('.filtre button').forEach(b=>b.onclick=()=>{
  $$('.filtre button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.kart').forEach(k=>k.hidden=!k.querySelector('h3').textContent.includes(b.dataset.f));
});
const d=document.getElementById('pencere');
$$('.kart .detay').forEach(b=>b.onclick=()=>{
  const k=b.closest('.kart'), i=k.querySelector('img'), p=k.querySelectorAll('p');
  d.querySelector('img').src=i.src; d.querySelector('img').alt=i.alt;
  d.querySelector('h3').textContent=k.querySelector('h3').textContent;
  d.querySelector('p').textContent=p[0].textContent+' · '+p[1].textContent;
  d.querySelector('a').href=k.querySelector('a').href;
  d.showModal();
});
(document.getElementById('form')||{}).onsubmit=e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  location.href='https://wa.me/905000000000?text='+encodeURIComponent(`Merhaba, ben ${f.get('ad')}. Ürün: ${f.get('urun')}. ${f.get('msg')}`);
};

if (document.querySelector('.kartlar')) {
// Arama, fiyat filtresi, sıralama ve favoriler
const kutu = document.querySelector('.kartlar');
const kartlar = [...kutu.children];
const ara = document.getElementById('ara'), butce = document.getElementById('butce'), sirala = document.getElementById('sirala');
const ad = k => k.querySelector('h3').textContent;
const fiyat = k => Number(k.querySelector('.fiyat').textContent.replace(/\D/g, ''));
let tur = '', favori = [];
try { favori = JSON.parse(localStorage.getItem('favori')) || []; } catch (e) {}

function uygula() {
  const q = ara.value.toLocaleLowerCase('tr');
  let sayi = 0;
  kartlar.forEach(k => {
    k.hidden = !(ad(k).includes(tur) && k.textContent.toLocaleLowerCase('tr').includes(q)
      && (!butce.value || fiyat(k) <= Number(butce.value)));
    if (!k.hidden) sayi++;
  });
  document.getElementById('sonuc').textContent = sayi ? sayi + ' ürün' : 'Uygun ürün bulunamadı.';
}
document.querySelectorAll('.filtre button').forEach(b => b.onclick = () => {
  tur = b.dataset.f;
  document.querySelectorAll('.filtre button').forEach(x => x.setAttribute('aria-pressed', x === b));
  uygula();
});
ara.oninput = butce.onchange = uygula;
sirala.onchange = () => {
  const s = Number(sirala.value);
  [...kartlar].sort((a, b) => s * (fiyat(a) - fiyat(b))).forEach(k => kutu.appendChild(k));
};
function favoriCiz() {
  kartlar.forEach(k => {
    const var_ = favori.includes(ad(k)), b = k.querySelector('.kalp');
    b.textContent = var_ ? '♥ Favorilerimde' : '♡ Favorilere ekle';
    b.setAttribute('aria-pressed', var_);
  });
  const g = document.getElementById('gonder');
  g.hidden = !favori.length;
  g.textContent = 'Favorilerimi gönder (' + favori.length + ')';
  g.href = 'https://wa.me/905000000000?text=' + encodeURIComponent('Merhaba, şu ürünlerle ilgileniyorum: ' + favori.join(', '));
}
kartlar.forEach(k => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'detay kalp';
  b.onclick = () => {
    favori = favori.includes(ad(k)) ? favori.filter(x => x !== ad(k)) : [...favori, ad(k)];
    try { localStorage.setItem('favori', JSON.stringify(favori)); } catch (e) {}
    favoriCiz();
  };
  k.querySelector('h3').after(b);
});
favoriCiz();
uygula();

}
