// ไฟล์ร่วมของทุกหน้า: Navbar, Footer, กรองผลงาน, Modal, Lightbox, รูปสำรองกรณีโหลดไม่ได้
const pages=[['index.html','หน้าแรก'],['about.html','ประวัติ'],['projects.html','ผลงาน'],['activities.html','กิจกรรม'],['contact.html','ติดต่อ']];
const cur=location.pathname.split('/').pop()||'index.html';
const link=(h,t,m)=>`<a href="${h}" class="${m?'block py-2':'px-3 py-2 rounded-lg'} ${h===cur?'bg-white text-blue-950 font-semibold':'text-blue-100 hover:text-white'}">${t}</a>`;
document.getElementById('nav').innerHTML=`<nav class="bg-blue-950 sticky top-0 z-40"><div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
<a href="index.html" class="text-white font-bold text-lg">กชพร สุทธิรักษ์</a>
<div class="hidden md:flex gap-1">${pages.map(p=>link(...p)).join('')}</div>
<button id="burger" class="md:hidden text-white text-2xl" aria-label="เมนู">☰</button></div>
<div id="mmenu" class="hidden md:hidden px-4 pb-3">${pages.map(p=>link(...p,1)).join('')}</div></nav>`;
document.getElementById('burger').onclick=()=>document.getElementById('mmenu').classList.toggle('hidden');
document.getElementById('footer').innerHTML=`<footer class="bg-blue-950 text-blue-100 mt-16"><div class="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row justify-between gap-2">
<p>Portfolio นางสาวกชพร สุทธิรักษ์ · โรงเรียนเตรียมอุดมศึกษาพัฒนาการ รัชดา</p><p>© 2026 สงวนลิขสิทธิ์ · ใช้ประกอบการยื่น TCAS รอบ Portfolio</p></div></footer>`;
const ph='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect fill="#dbeafe" width="100%" height="100%"/><text x="50%" y="50%" fill="#1e3a8a" font-size="28" text-anchor="middle">รูปภาพตัวอย่าง</text></svg>');
document.querySelectorAll('img').forEach(i=>i.addEventListener('error',()=>{i.onerror=null;i.src=ph}));
// กรองผลงาน
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('bg-blue-950','text-white'));
  b.classList.add('bg-blue-950','text-white');
  document.querySelectorAll('[data-cat]').forEach(c=>c.classList.toggle('hidden',b.dataset.filter!=='all'&&c.dataset.cat!==b.dataset.filter));
});
// Modal / Lightbox
const ov=document.getElementById('overlay');
if(ov){
  const show=h=>{ov.innerHTML=h;ov.classList.remove('hidden');ov.classList.add('flex')};
  const hide=()=>{ov.classList.add('hidden');ov.classList.remove('flex')};
  ov.onclick=e=>{if(e.target===ov||e.target.dataset.close!==undefined)hide()};
  document.addEventListener('keydown',e=>e.key==='Escape'&&hide());
  document.querySelectorAll('[data-modal]').forEach(c=>c.onclick=()=>{
    const src=c.querySelector('img').src.replace('w=800','w=1400');
    show(`<div class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-auto"><img src="${src}" alt="" class="w-full aspect-video object-cover">
    <div class="p-6"><h3 class="text-2xl font-bold text-blue-950">${c.dataset.title}</h3><p class="text-slate-600 mt-3 leading-relaxed">${c.dataset.desc}</p>
    <button data-close class="mt-5 px-5 py-2 rounded-lg bg-blue-950 text-white">ปิด</button></div></div>`)});
  document.querySelectorAll('[data-lightbox]').forEach(i=>i.onclick=()=>show(`<img src="${i.src.replace('w=800','w=1600')}" alt="${i.alt}" class="max-h-[90vh] max-w-full rounded-lg">`));
}
// ฟอร์มติดต่อ (ตัวอย่าง: ยังไม่ส่งข้อมูลไปเซิร์ฟเวอร์)
const f=document.getElementById('contactForm');
if(f)f.onsubmit=e=>{e.preventDefault();f.reset();document.getElementById('sent').classList.remove('hidden')};
