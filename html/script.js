function showSection(id,btn){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.sidebar button').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
}

function openLightbox(src){
  document.getElementById('lightbox').style.display='flex';
  document.getElementById('lightbox-img').src=src;
}

function closeLightbox(){
  document.getElementById('lightbox').style.display='none';
}

document.getElementById('lightbox').addEventListener('click',(e)=>{
  if(e.target.id==='lightbox') closeLightbox();
});

