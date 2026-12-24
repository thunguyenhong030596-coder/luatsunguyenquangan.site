// 24/12/2026: chữ theo ngôn ngữ trang (vi, en, zh)
var NN=(function(){var l=(document.documentElement.lang||'vi').toLowerCase();l=l.indexOf('zh')===0?'zh':l.indexOf('en')===0?'en':'vi';return {
vi:{dong:'Đóng',aria:'Biển hiệu Công ty Luật Quảng An và Cộng sự',link:'https://zalo.me/0777801708',tit:'Nhắn Zalo cho luật sư',ten:'CÔNG TY LUẬT<b>QUẢNG AN &amp; CỘNG SỰ</b>',nhan:'Luật sư giải quyết',kenh:'Zalo',so:'Nhắn luật sư<br>0777 801 708',tat:'Tắt',
 doc:['Tranh chấp<br>đất đai','Ly hôn<br>Chia tài sản<br>Giành nuôi con','Đòi nợ<br>Hợp đồng<br>Đặt cọc','Ngân hàng<br>khởi kiện<br>đòi nợ','Bào chữa<br>hình sự','Nợ lương<br>Sa thải<br>BHXH','Thừa kế<br>Di chúc','Doanh nghiệp<br>Góp vốn<br>Thuế','Khiếu nại<br>Thu hồi đất<br>Bồi thường'],
 ngang:['Tranh chấp đất đai','Ly hôn, chia tài sản, giành nuôi con','Đòi nợ, hợp đồng, đặt cọc','Ngân hàng khởi kiện đòi nợ','Bào chữa hình sự','Nợ lương, sa thải, BHXH','Thừa kế, di chúc','Doanh nghiệp, góp vốn, thuế','Khiếu nại, thu hồi đất, bồi thường','Nhắn Zalo 0777 801 708']},
en:{dong:'Close',aria:'Quang An & Associates Law Company',link:'https://wa.me/84777801708',tit:'Message the lawyer on WhatsApp',ten:'LAW COMPANY<b>QUANG AN<br>&amp; ASSOCIATES</b>',nhan:'We handle',kenh:'WhatsApp',so:'Message us<br>+84 777 801 708',tat:'Close',
 doc:['Land<br>disputes','Divorce<br>Property<br>Custody','Debt recovery<br>Contracts<br>Deposits','Bank loan<br>litigation','Criminal<br>defence','Unpaid wages<br>Dismissal<br>Work permits','Inheritance<br>Wills','Company setup<br>Investment<br>Tax','Complaints<br>Land recovery<br>Compensation'],
 ngang:['Land disputes','Divorce, property, custody','Debt recovery, contracts, deposits','Bank loan litigation','Criminal defence','Unpaid wages, dismissal, work permits','Inheritance, wills','Company setup, investment, tax','Complaints, land recovery, compensation','WhatsApp +84 777 801 708']},
zh:{dong:'关闭',aria:'广安律师事务所',link:'https://zalo.me/0777801708',tit:'通过 Zalo 联系律师',ten:'广安律师事务所<b>QUANG AN<br>&amp; ASSOCIATES</b>',nhan:'律师办理',kenh:'Zalo',so:'联系律师<br>+84 777 801 708',tat:'关闭',
 doc:['土地纠纷','离婚<br>财产分割<br>子女抚养','追讨债务<br>合同<br>定金','银行贷款<br>诉讼','刑事辩护','欠薪<br>解雇<br>劳动许可证','继承<br>遗嘱','公司设立<br>投资<br>税务','行政申诉<br>征地<br>补偿'],
 ngang:['土地纠纷','离婚、财产分割、子女抚养','追讨债务、合同、定金','银行贷款诉讼','刑事辩护','欠薪、解雇、劳动许可证','继承、遗嘱','公司设立、投资、税务','行政申诉、征地、补偿','Zalo / WhatsApp +84 777 801 708']}}[l]})();
// Menu điện thoại và thanh liên hệ dưới màn hình
(function(){
  var top=document.getElementById('top'),btn=top&&top.querySelector('.menu-btn');
  function dat(mo){top.classList.toggle('open',mo);btn.setAttribute('aria-expanded',mo);btn.textContent=mo?NN.dong:'Menu'}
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
    var d=document.createElement('aside');d.className='bien-doc '+ben;d.setAttribute('aria-label',NN.aria);
    var viec=NN.doc;
    var ds='<i>'+viec.join('</i><i>')+'</i>';
    d.innerHTML='<a href="'+NN.link+'" target="_blank" rel="noopener" title="'+NN.tit+'">'
      +'<img src="img/logo-tron.webp?v=1" alt="" width="70" height="70">'
      +'<span class="bd-ten">'+NN.ten+'</span>'
      +'<span class="bd-nhan">'+NN.nhan+'</span>'
      +'<span class="bd-chay"><span class="bd-ray">'+ds+ds+'</span></span>'
      +'<span class="bd-zalo">'+NN.kenh+'</span><span class="bd-so">'+NN.so+'</span></a>'
      +'<button type="button" aria-label="'+NN.tat+'" title="'+NN.tat+'">\u00d7</button>';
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

// 23/12/2026: bảng chữ chạy ngang một dòng dưới thanh đầu trang (điện thoại, màn hình hẹp) — bấm mở Zalo, nút X để tắt
(function(){
  try{if(sessionStorage.getItem('bienNgang'))return}catch(e){}
  var top=document.getElementById('top');if(!top)return;
  var viec=NN.ngang;
  var ds='<i>'+viec.join('</i><i>')+'</i>';
  var d=document.createElement('div');d.className='bien-ngang';d.setAttribute('role','complementary');d.setAttribute('aria-label','Các việc luật sư nhận giải quyết');
  d.innerHTML='<a href="'+NN.link+'" target="_blank" rel="noopener" title="'+NN.tit+'"><span class="bn-nhan">'+NN.nhan+'</span><span class="bn-chay"><span class="bn-ray">'+ds+ds+'</span></span></a><button type="button" aria-label="'+NN.tat+'" title="'+NN.tat+'">\u00d7</button>';
  d.querySelector('button').addEventListener('click',function(){d.remove();try{sessionStorage.setItem('bienNgang','1')}catch(e){}});
  top.parentNode.insertBefore(d,top.nextSibling);
})();
