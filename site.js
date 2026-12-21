// Menu điện thoại và thanh liên hệ dưới màn hình
(function(){
  var top=document.getElementById('top'),btn=top&&top.querySelector('.menu-btn');
  function dat(mo){top.classList.toggle('open',mo);btn.setAttribute('aria-expanded',mo);btn.textContent=mo?'Đóng':'Menu'}
  if(btn){
    btn.addEventListener('click',function(){dat(!top.classList.contains('open'))});
    top.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){dat(false)})});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&top.classList.contains('open')){dat(false);btn.focus()}});
    document.addEventListener('click',function(e){if(top.classList.contains('open')&&!top.contains(e.target))dat(false)});
  }
  // Nút Zalo ở đầu trang còn trên màn hình thì ẩn thanh dưới để khỏi trùng
  var bar=document.querySelector('.bar'),cta=document.querySelector('.hero-full .cta-row');
  if(bar&&cta&&'IntersectionObserver' in window){
    new IntersectionObserver(function(x){bar.classList.toggle('an',x[0].isIntersecting)}).observe(cta);
  }
})();
