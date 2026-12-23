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

// 23/12/2026: biển hiệu dọc hai bên trang — bấm mở Zalo, nút X để tắt (nhớ trong phiên xem)
(function(){
  var nho={};try{nho=JSON.parse(sessionStorage.getItem('bienDoc')||'{}')}catch(e){}
  ['trai','phai'].forEach(function(ben){
    if(nho[ben])return;
    var d=document.createElement('aside');d.className='bien-doc '+ben;d.setAttribute('aria-label','Biển hiệu Công ty Luật Quảng An và Cộng sự');
    d.innerHTML='<a href="https://zalo.me/0777801708" target="_blank" rel="noopener" title="Nhắn Zalo cho luật sư">'
      +'<img src="img/logo-mark-nga.webp?v=1" alt="" width="320" height="320">'
      +'<div><div class="bd-ten">CÔNG TY<br>LUẬT<b>QUẢNG AN<br>VÀ CỘNG SỰ</b></div><div class="bd-en">Quang An &amp; Associates<br>Law Company</div></div>'
      +'<div class="bd-viec">Tư vấn pháp luật<br>Tranh tụng<br>Doanh nghiệp<br>Đất đai<br>Hôn nhân gia đình</div>'
      +'<div class="bd-dc">51N/2 đường HT05,<br>phường Tân Thới Hiệp,<br>Thành phố Hồ Chí Minh</div>'
      +'<div class="bd-dt">ĐT: 0817 017 649<br>0777 801 708</div>'
      +'<span class="bd-zalo">Nhắn Zalo</span></a>'
      +'<button type="button" aria-label="Tắt biển hiệu" title="Tắt">\u00d7</button>';
    d.querySelector('button').addEventListener('click',function(){d.remove();document.body.classList.remove('bien-'+ben);nho[ben]=1;try{sessionStorage.setItem('bienDoc',JSON.stringify(nho))}catch(e){}});
    document.body.appendChild(d);document.body.classList.add('bien-'+ben);
  });
})();
