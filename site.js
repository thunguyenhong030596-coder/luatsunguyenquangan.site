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
    var viec=['Tranh chấp<br>đất đai','Ly hôn<br>Chia tài sản<br>Giành nuôi con','Đòi nợ<br>Hợp đồng<br>Đặt cọc','Ngân hàng<br>khởi kiện<br>đòi nợ','Bào chữa<br>hình sự','Nợ lương<br>Sa thải<br>BHXH','Thừa kế<br>Di chúc','Doanh nghiệp<br>Góp vốn<br>Thuế','Khiếu nại<br>Thu hồi đất<br>Bồi thường'];
    var ds='<i>'+viec.join('</i><i>')+'</i>';
    d.innerHTML='<a href="https://zalo.me/0777801708" target="_blank" rel="noopener" title="Nhắn Zalo cho luật sư">'
      +'<img src="img/logo-tron.webp?v=1" alt="" width="70" height="70">'
      +'<span class="bd-ten">CÔNG TY LUẬT<b>QUẢNG AN &amp; CỘNG SỰ</b></span>'
      +'<span class="bd-nhan">Luật sư giải quyết</span>'
      +'<span class="bd-chay"><span class="bd-ray">'+ds+ds+'</span></span>'
      +'<span class="bd-zalo">Zalo</span><span class="bd-so">Nhắn luật sư<br>0777 801 708</span></a>'
      +'<button type="button" aria-label="Tắt biển hiệu" title="Tắt">\u00d7</button>';
    d.querySelector('button').addEventListener('click',function(){d.remove();document.body.classList.remove('bien-'+ben);nho[ben]=1;try{sessionStorage.setItem('bienDoc',JSON.stringify(nho))}catch(e){}});
    document.body.appendChild(d);document.body.classList.add('bien-'+ben);
  });
})();
// 23/12/2026: dải "Bài viết mới" ở trang chủ đổi từng đợt 3 bài, rê chuột vào thì dừng
(function(){
  var x=document.querySelector('.strip-xoay');if(!x)return;
  var tr=[].slice.call(x.children),n=tr.length,i=0,dung=false,cham=document.querySelector('.strip-cham'),nut=[];
  if(n<2)return;
  function toi(k){
    if(k===i)return;
    var cu=tr[i];cu.classList.remove('dang');cu.classList.add('ra');
    setTimeout(function(){cu.classList.remove('ra')},700);
    i=k;tr[i].classList.add('dang');
    nut.forEach(function(b,j){b.classList.toggle('dang',j===i)});
  }
  if(cham){tr.forEach(function(_,j){var b=document.createElement('i');if(!j)b.className='dang';b.addEventListener('click',function(){toi(j)});cham.appendChild(b);nut.push(b)})}
  var hop=x.closest('.hero-strip')||x;
  hop.addEventListener('mouseenter',function(){dung=true});
  hop.addEventListener('mouseleave',function(){dung=false});
  setInterval(function(){if(!dung&&!document.hidden)toi((i+1)%n)},5000);
})();
// 23/12/2026: khung bài viết nổi bật cạnh phần giới thiệu luật sư — mỗi lần một bài, 6 giây đổi, rê chuột vào thì dừng
(function(){
  var k=document.querySelector('.hero-bai');if(!k)return;
  var b=[].slice.call(k.querySelectorAll('.hb-bai')),n=b.length,i=0,dung=false,dem=k.querySelector('.hb-dem');
  if(n<2)return;
  function toi(j){
    j=(j+n)%n;if(j===i)return;
    var cu=b[i];cu.classList.remove('dang');cu.classList.add('ra');
    setTimeout(function(){cu.classList.remove('ra')},750);
    i=j;b[i].classList.add('dang');if(dem)dem.textContent=(i+1)+'/'+n;
  }
  k.querySelector('.hb-lui').addEventListener('click',function(){toi(i-1)});
  k.querySelector('.hb-toi').addEventListener('click',function(){toi(i+1)});
  k.addEventListener('mouseenter',function(){dung=true});
  k.addEventListener('mouseleave',function(){dung=false});
  setInterval(function(){if(!dung&&!document.hidden&&k.offsetParent)toi(i+1)},6000);
})();
