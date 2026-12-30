// 24/12/2026: chữ theo ngôn ngữ trang (vi, en, zh)
var NN=(function(){var l=(document.documentElement.lang||'vi').toLowerCase();l=l.indexOf('zh')===0?'zh':l.indexOf('en')===0?'en':'vi';return {
vi:{dong:'Đóng',aria:'Biển hiệu Công ty Luật Quảng An và Cộng sự',link:'https://zalo.me/0777801708',tit:'Nhắn Zalo cho luật sư',ten:'CÔNG TY LUẬT<b>QUẢNG AN &amp; CỘNG SỰ</b>',nhan:'Luật sư giải quyết',kenh:'Zalo',so:'Nhắn luật sư<br>0777 801 708',tat:'Tắt',
 doc:['Tranh chấp<br>đất đai','Ly hôn<br>Chia tài sản<br>Giành nuôi con','Đòi nợ<br>Hợp đồng<br>Đặt cọc','Ngân hàng<br>khởi kiện<br>đòi nợ','Bào chữa<br>hình sự','Nợ lương<br>Sa thải<br>BHXH','Thừa kế<br>Di chúc','Doanh nghiệp<br>Góp vốn<br>Thuế','Khiếu nại<br>Thu hồi đất<br>Bồi thường'],
 ngang:['Tranh chấp đất đai','Ly hôn, chia tài sản, giành nuôi con','Đòi nợ, hợp đồng, đặt cọc','Ngân hàng khởi kiện đòi nợ','Bào chữa hình sự','Nợ lương, sa thải, BHXH','Thừa kế, di chúc','Doanh nghiệp, góp vốn, thuế','Khiếu nại, thu hồi đất, bồi thường','Nhắn Zalo 0777 801 708']},
en:{dong:'Close',aria:'Quang An & Associates Law Company',link:'https://wa.me/84777801708',tit:'Message the lawyer on WhatsApp',ten:'LAW COMPANY<b>QUANG AN<br>&amp; ASSOCIATES</b>',nhan:'We handle',kenh:'WhatsApp',so:'Message us<br>+84 777 801 708',tat:'Close',
 doc:['Land<br>disputes','Divorce<br>Property<br>Custody','Debt recovery<br>Contracts<br>Deposits','Bank loan<br>litigation','Criminal<br>defence','Unpaid wages<br>Dismissal<br>Work permits','Inheritance<br>Wills','Company setup<br>Investment<br>Tax','Complaints<br>Land recovery<br>Compensation'],
 ngang:['Land disputes','Divorce, property, custody','Debt recovery, contracts, deposits','Bank loan litigation','Criminal defence','Unpaid wages, dismissal, work permits','Inheritance, wills','Company setup, investment, tax','Complaints, land recovery, compensation','WhatsApp +84 777 801 708']},
zh:{dong:'关闭',aria:'Quang An & Associates',link:'https://zalo.me/0777801708',tit:'通过 Zalo 联系律师',ten:'律师事务所<b>QUANG AN<br>&amp; ASSOCIATES</b>',nhan:'律师办理',kenh:'Zalo',so:'联系律师<br>+84 777 801 708',tat:'关闭',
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
      +'<button type="button" aria-label="'+NN.tat+'" title="'+NN.tat+'">\u00d7</button>'
      +'<span class="bd-kenh">'+(NN.kenh==='Zalo'?'<a href="https://wa.me/84777801708" target="_blank" rel="noopener">WhatsApp</a>':'<a href="https://zalo.me/0777801708" target="_blank" rel="noopener">Zalo</a>')+'<a href="https://t.me/+84777801708" target="_blank" rel="noopener">Telegram</a></span>';d.classList.add('co-kenh');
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

// 24/12/2026: hiệu ứng theo mùa. Tuyết rơi đến hết 31/12/2026; hoa mai hai bên từ 01/01/2027 đến hết 28/02/2027. Có nút bật/tắt nhạc nền.
(function(){
  var now=new Date(),y=now.getFullYear(),m=now.getMonth()+1,d=now.getDate(),mua=null;
  try{var q=/[?&]mua=(tuyet|mai)/.exec(location.search);if(q)mua=q[1]}catch(e){}
  if(!mua){if(y===2026&&m===12&&d<30)mua='tuyet';else if((y===2026&&m===12)||(y===2027&&(m===1||m===2)))mua='mai'}
  if(!mua)return;
  var giam=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st=document.createElement('style');
  st.textContent='.mua-cv{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:65}.noel-non{position:absolute;pointer-events:none;z-index:3;transform:rotate(-26deg) scaleX(-1);filter:drop-shadow(0 3px 4px rgba(0,0,0,.28))}.noel-non img,.noel-cay img{display:block;width:100%;height:auto;border-radius:0;box-shadow:none}.noel-cay{position:absolute;pointer-events:none;z-index:5;opacity:0;transition:opacity .25s;filter:drop-shadow(0 6px 8px rgba(0,0,0,.22))}'
    +'.mua-mai{position:fixed;top:0;width:min(22vw,230px);pointer-events:none;z-index:64;opacity:.95}.mua-mai.phai{transform:scaleX(-1)}'
    +'@media (max-width:700px){.mua-mai{width:34vw;opacity:.8}}'
    +'.mua-nhac{position:fixed;z-index:75;bottom:18px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(0,0,0,.15);background:#fff;color:#7A161C;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18);display:grid;place-items:center}'
    +'.mua-nhac.tat{color:#8a8f98}.mua-nhac.tat::after{content:"";position:absolute;width:26px;height:2px;background:#8a8f98;transform:rotate(-45deg)}'
    +'@media (max-width:1000px){.mua-nhac{bottom:84px;width:40px;height:40px}}';
  document.head.appendChild(st);
  function le(){var cs=getComputedStyle(document.body);return [parseFloat(cs.paddingLeft)||0,parseFloat(cs.paddingRight)||0]}
  // nhạc nền
  var hny=(y===2026&&m===12)||(y===2027&&m===1&&d<=15);var a=new Audio(mua==='tuyet'?'nhac-noel.mp3':hny?'happy-new-year.mp3':'nhac-xuan.mp3');a.loop=true;a.volume=.22;a.preload='none';
  var tatSan=false;try{tatSan=localStorage.getItem('nhacMua')==='tat'}catch(e){}
  var nut=document.createElement('button');nut.type='button';nut.className='mua-nhac tat';nut.textContent='\u266A';
  var nhan={vi:['Bật nhạc','Tắt nhạc'],en:['Play music','Stop music'],zh:['播放音乐','关闭音乐']}[(document.documentElement.lang||'vi').toLowerCase().indexOf('zh')===0?'zh':(document.documentElement.lang||'vi').toLowerCase().indexOf('en')===0?'en':'vi'];
  function ve(){var dang=!a.paused;nut.classList.toggle('tat',!dang);nut.title=nhan[dang?1:0];nut.setAttribute('aria-label',nhan[dang?1:0]);nut.setAttribute('aria-pressed',dang)}
  function phat(){var p=a.play();if(p&&p.then)p.then(ve,ve);else ve()}
  nut.addEventListener('click',function(e){e.stopPropagation();if(a.paused){phat();try{localStorage.setItem('nhacMua','bat')}catch(e){}}else{a.pause();ve();try{localStorage.setItem('nhacMua','tat')}catch(e){}}});
  a.addEventListener('pause',ve);a.addEventListener('play',ve);
  document.body.appendChild(nut);ve();
  // trình duyệt chỉ cho phát tiếng sau khi người xem chạm vào trang: phát ở lần chạm đầu tiên, trừ khi người xem đã tắt
  if(!tatSan){var lan=function(){document.removeEventListener('pointerdown',lan,true);document.removeEventListener('keydown',lan,true);if(a.paused)phat()};document.addEventListener('pointerdown',lan,true);document.addEventListener('keydown',lan,true)}
  document.addEventListener('visibilitychange',function(){if(document.hidden&&!a.paused){a.pause();a._tamDung=1}else if(!document.hidden&&a._tamDung){a._tamDung=0;phat()}});
  // hoa mai hai bên
  var canh=[];
  if(mua==='mai'&&0){
    var hoa=function(x,y,r,g){var s='<g transform="translate('+x+' '+y+') rotate('+g+')">';for(var i=0;i<5;i++)s+='<ellipse cx="0" cy="'+(-r*.62)+'" rx="'+r*.46+'" ry="'+r*.6+'" fill="#F7C531" stroke="#D9981A" stroke-width=".6" transform="rotate('+i*72+')"/>';return s+'<circle r="'+r*.26+'" fill="#C8791A"/><circle r="'+r*.1+'" fill="#7A3E0C"/></g>'};
    var nu=function(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#E9B424" stroke="#B9801A" stroke-width=".6"/><circle cx="'+(x-r*.2)+'" cy="'+(y+r*.9)+'" r="'+r*.45+'" fill="#6E8B3D"/>'};
    var svg='<svg viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
      +'<g fill="none" stroke="#5B3A22" stroke-linecap="round"><path d="M-6 8 C50 40 78 84 96 150 S150 262 214 300" stroke-width="7"/><path d="M52 44 C96 40 132 56 168 44" stroke-width="4"/><path d="M90 128 C128 120 160 136 196 124 S244 132 268 112" stroke-width="3.5"/><path d="M118 208 C96 232 76 248 44 262" stroke-width="3"/><path d="M158 258 C190 248 214 232 246 236" stroke-width="2.6"/><path d="M34 28 C28 62 30 88 14 118" stroke-width="3"/></g>'
      +hoa(168,44,17,10)+hoa(120,50,13,40)+hoa(196,124,18,25)+hoa(268,112,13,60)+hoa(150,130,12,5)+hoa(96,150,15,70)+hoa(44,262,16,15)+hoa(84,242,12,50)+hoa(246,236,15,35)+hoa(214,300,17,0)+hoa(14,118,14,20)+hoa(30,72,11,80)+hoa(132,190,12,30)
      +nu(228,120,5)+nu(104,226,4.5)+nu(190,252,4.5)+nu(70,50,4.5)+nu(182,280,4)+nu(24,96,4)+'</svg>';
    ['trai','phai'].forEach(function(b){var e=document.createElement('div');e.className='mua-mai '+b;e.innerHTML=svg;document.body.appendChild(e);canh.push(e)});
    var dat=function(){var l=le(),top=document.getElementById('top'),h=top?top.offsetHeight:0;canh[0].style.left=l[0]+'px';canh[1].style.right=l[1]+'px';canh.forEach(function(e){e.style.top=h+'px'})};
    dat();addEventListener('resize',dat);setTimeout(dat,600);
  }
  // phao
  if(mua==='mai'&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
    var pc=document.createElement('canvas');pc.className='mua-cv';pc.setAttribute('aria-hidden','true');document.body.appendChild(pc);
    var px=pc.getContext('2d'),PW=0,PH=0,pd=Math.min(window.devicePixelRatio||1,2),ten=[],tia=[],pt0=0,hen=600,
        bm=['#e0262b','#f0a500','#e83e8c','#ff6a13','#c8102e','#d99a00','#2f9e44','#7b3fe4'];
    var pco=function(){PW=innerWidth;PH=innerHeight;pc.width=PW*pd;pc.height=PH*pd;px.setTransform(pd,0,0,pd,0,0)};pco();addEventListener('resize',pco);
    var ban=function(){var k=Math.sqrt(PH/800);ten.push({x:PW*(.1+Math.random()*.8),y:PH+8,ox:0,oy:0,vx:(Math.random()-.5)*1.4,vy:-(10.5+Math.random()*3.5)*k,m:bm[Math.floor(Math.random()*bm.length)]})};
    var no=function(t){var n=Math.round(54+Math.random()*36),v0=(3.2+Math.random()*2.2)*Math.min(1.25,Math.max(.7,PW/1300)),m2=bm[Math.floor(Math.random()*bm.length)],doi=Math.random()<.4;
      for(var i=0;i<n;i++){var a=6.283*i/n+Math.random()*.08,v=v0*(.55+Math.random()*.5);tia.push({x:t.x,y:t.y,ox:t.x,oy:t.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,r:.011+Math.random()*.009,m:doi&&i%2?m2:t.m})}
      for(var j=0;j<14;j++){var a2=Math.random()*6.283,v2=v0*.3*Math.random();tia.push({x:t.x,y:t.y,ox:t.x,oy:t.y,vx:Math.cos(a2)*v2,vy:Math.sin(a2)*v2,l:1,r:.03,m:'#f7c531'})}};
    var pb=function(t){requestAnimationFrame(pb);if(document.hidden){pt0=t;return}var dt=Math.min((t-pt0)/16.7,3)||1;pt0=t;
      hen-=dt*16.7;if(hen<=0){var sl=1+(Math.random()<.45?1:0)+(Math.random()<.15?1:0);for(var s=0;s<sl;s++)setTimeout(ban,s*260);hen=2300+Math.random()*2600}
      px.clearRect(0,0,PW,PH);px.lineCap='round';
      for(var i=ten.length-1;i>=0;i--){var o=ten[i];o.ox=o.x;o.oy=o.y;o.vy+=.16*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;
        px.globalAlpha=.9;px.strokeStyle=o.m;px.lineWidth=2.4;px.beginPath();px.moveTo(o.x-o.vx*5,o.y-o.vy*5);px.lineTo(o.x,o.y);px.stroke();
        px.globalAlpha=1;px.fillStyle='#f7c531';px.beginPath();px.arc(o.x,o.y,2.2,0,6.283);px.fill();
        if(o.vy>=-1.2){no(o);ten.splice(i,1)}}
      for(var k=tia.length-1;k>=0;k--){var h=tia[k];h.ox=h.x;h.oy=h.y;h.vx*=Math.pow(.972,dt);h.vy=h.vy*Math.pow(.972,dt)+.045*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.l-=h.r*dt;
        if(h.l<=0){tia.splice(k,1);continue}
        px.globalAlpha=Math.min(1,h.l*1.5);px.strokeStyle=h.m;px.lineWidth=1.2+1.6*h.l;px.beginPath();px.moveTo(h.x-h.vx*3.2,h.y-h.vy*3.2);px.lineTo(h.x,h.y);px.stroke()}
      px.globalAlpha=1};
    requestAnimationFrame(pb);
  }
  // /phao
  // noel
  if(mua){
    var nonSvg='<img src="img/noel-mu.webp" alt="" width="360" height="389">';
    var nons=[];if(mua==='tuyet')document.querySelectorAll('.brand img.mark,.hero-logo-lon').forEach(function(im){var p=im.parentNode;if(getComputedStyle(p).position==='static')p.style.position='relative';var e=document.createElement('span');e.className='noel-non';e.innerHTML=nonSvg;p.appendChild(e);nons.push([im,e])});
    var cay='<img src="img/noel-cay.webp" alt="" width="300" height="519">';
    var tet=['<img src="img/tet-mai.webp" alt="" width="300" height="462">','<img src="img/tet-dao.webp" alt="" width="300" height="439">'];var cs2=[];['trai','phai'].forEach(function(b,i){var e=document.createElement('div');e.className='noel-cay';e.innerHTML=mua==='tuyet'?cay:tet[i];document.body.appendChild(e);cs2.push(e)});
    var datNoel=function(){
      nons.forEach(function(x){var im=x[0],e=x[1],w=im.offsetWidth;if(!w){e.style.display='none';return}e.style.display='';var nho=w<110;e.style.width=(w*(nho?.5:.4))+'px';e.style.left=(im.offsetLeft-w*(nho?.1:.12))+'px';e.style.top=(im.offsetTop-w*(nho?.1:.2))+'px'});
      var l=le(),b=document.querySelector('.top .brand'),r=b?b.getBoundingClientRect().left:0,gap=r-l[0],w=Math.min(gap-8,mua==='tuyet'?150:190);
      // cây ĐỨNG YÊN trong trang (không chạy theo màn hình): đặt ở khe trống cạnh phần đầu trang, cuộn xuống là trôi mất
      var top=document.getElementById('top'),hd=top?top.getBoundingClientRect().bottom+pageYOffset:0,mn=document.querySelector('main'),kh=mn?(mn.classList.contains('wrap')?mn:mn.firstElementChild):null;
      var day=kh?kh.getBoundingClientRect().bottom+pageYOffset:innerHeight,h=w*(mua==='tuyet'?1.73:1.54),y=Math.min(day-12,innerHeight-112)-h;
      cs2.forEach(function(e,i){if(w<46||y<hd+10){e.style.display='none';return}e.style.display='';e.style.width=w+'px';e.style.top=y+'px';e.style[i?'right':'left']=((i?l[1]:l[0])+(gap-w)/2)+'px';e.style.opacity='1';
        if(pageYOffset<5){var r=e.getBoundingClientRect(),ok=true;for(var p=0;p<3&&ok;p++)for(var q=0;q<5&&ok;q++){var el=document.elementFromPoint(r.left+w*(.12+.38*p),r.top+h*(.04+.23*q));if(el&&el.closest('a,button,article,figure,img,h1,h2,h3,p,li,form,.bien-doc'))ok=false}if(!ok)e.style.display='none'}});
    };
    datNoel();addEventListener('resize',datNoel);addEventListener('load',datNoel);setTimeout(datNoel,700);document.addEventListener('click',function(){setTimeout(datNoel,60)});
  }
  // /noel
  if(giam)return;
  // tuyết hoặc cánh mai rơi
  var cv=document.createElement('canvas');cv.className='mua-cv';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var c=cv.getContext('2d'),W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2),hat=[];
  function co(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0)}
  co();addEventListener('resize',co);
  var n=mua==='tuyet'?Math.round(Math.min(280,Math.max(70,W*H/6500))):Math.round(Math.min(64,Math.max(22,W/26)));
  function moi(dau){return {x:Math.random()*W,y:dau?Math.random()*H:-12,r:mua==='tuyet'?.6+Math.random()*.9:4+Math.random()*4,v:mua==='tuyet'?.16+Math.random()*.5:.5+Math.random()*.9,p:Math.random()*6.28,s:.4+Math.random()*.9,g:Math.random()*6.28}}
  for(var i=0;i<n;i++)hat.push(moi(true));
  var truoc=0;
  function buoc(t){
    requestAnimationFrame(buoc);
    if(document.hidden)return;
    var dt=Math.min(40,t-truoc||16)/16;truoc=t;
    c.clearRect(0,0,W,H);
    for(var i=0;i<hat.length;i++){var h=hat[i];h.p+=.012*h.s*dt;h.y+=h.v*dt;h.x+=Math.sin(h.p)*(mua==='tuyet'?.2:.6)*h.s*dt;
      if(h.y>H+14||h.x<-20||h.x>W+20){hat[i]=moi(false);continue}
      if(mua==='tuyet'){c.save();c.translate(h.x,h.y);c.rotate(h.g*.3-.9);c.beginPath();c.ellipse(0,0,h.r,h.r*(1+h.s*1.3),0,0,6.283);c.fillStyle='rgba(120,172,228,'+(.5+.3*h.s)+')';c.fill();c.restore()}
      else{h.g+=.02*h.s*dt;c.save();c.translate(h.x,h.y);c.rotate(h.g);c.scale(1,.6+.4*Math.sin(h.p*2));c.shadowColor='rgba(150,100,10,.35)';c.shadowBlur=3;if(h.s>.95){for(var k=0;k<5;k++){c.rotate(1.2566);c.beginPath();c.ellipse(0,-h.r*.62,h.r*.42,h.r*.6,0,0,6.283);c.fillStyle='rgba(248,200,52,.95)';c.fill()}c.shadowBlur=0;c.beginPath();c.arc(0,0,h.r*.26,0,6.283);c.fillStyle='rgba(200,121,26,.95)';c.fill()}else{c.beginPath();c.ellipse(0,0,h.r*.62,h.r,0,0,6.283);c.fillStyle='rgba(247,197,49,.92)';c.fill()}c.restore()}
    }
    c.shadowBlur=0;
  }
  requestAnimationFrame(buoc);
})();

/* 24/12/2026: form gửi yêu cầu (mở email hoặc chat của chính người dùng, không gửi qua máy chủ) */
(function(){var f=document.querySelector('.yc-f');if(!f)return;
function txt(){var o=[];f.querySelectorAll('label').forEach(function(l){var i=l.querySelector('input,select,textarea');var v=(i.value||'').trim();if(v)o.push(l.firstChild.textContent.trim()+': '+v)});return o.join('\n')}
f.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b)return;var t=txt();
if(b.getAttribute('data-go')==='mail'){location.href='mailto:n.quangan1708@gmail.com?subject='+encodeURIComponent(f.getAttribute('data-s'))+'&body='+encodeURIComponent(t)}
else{var done=function(){f.querySelector('.yc-ok').textContent=f.getAttribute('data-ok');window.open(f.getAttribute('data-z'),'_blank','noopener')};
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,done)}else{done()}}})})();



// muc
(function(){var top=document.getElementById('top');if(!top)return;
function dau(){var q=new URLSearchParams(location.search),c=q.get('chu-de')||q.get('topic')||'';top.querySelectorAll('.nav a.m').forEach(function(a){var m=a.getAttribute('data-m');var on=m?(m===c&&/blog\.html|articles\.html/.test(location.pathname)):(a.getAttribute('href')===location.pathname.split('/').pop());if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
dau();document.addEventListener('muc-doi',dau);
top.querySelectorAll('.nav a.m[data-m]').forEach(function(a){a.addEventListener('click',function(e){var p=location.pathname.split('/').pop()||'index.html';if(a.getAttribute('href').split('?')[0]===p){/* cùng trang: tải lại theo mục */}})});
var gon=false;function cuon(){var y=window.pageYOffset;if(!gon&&y>320){gon=true;top.classList.add('cuon')}else if(gon&&y<40){gon=false;top.classList.remove('cuon')}}
window.addEventListener('scroll',cuon,{passive:true});cuon()})();
// /muc
