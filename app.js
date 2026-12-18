const grid=document.getElementById('chapterGrid');
const search=document.getElementById('searchInput');
const dlg=document.getElementById('lessonDialog');
let allSlides=[],groups=[],current=0;
function technicalRef(n){
 if(n===19)return '<p class="tech-reference"><a href="https://www.ti.com/product/SN74HC08" target="_blank" rel="noopener">مشخصات و دیتاشیت 74HC08 از Texas Instruments</a> · <a href="https://www.ti.com/product/SN74LS08" target="_blank" rel="noopener">مشخصات 74LS08</a> · <a href="https://www.ti.com/product/CD4077B" target="_blank" rel="noopener">مشخصات CD4077B (XNOR)</a></p>';
 if(n===20)return '<p class="tech-reference"><a href="https://www.ti.com/lit/ds/symlink/sn74hc08.pdf" target="_blank" rel="noopener">دیتاشیت رسمی SN74HC08؛ محدوده تغذیه ۲ تا ۶ ولت</a> · <a href="https://www.ti.com/product/SN74LS08" target="_blank" rel="noopener">دیتاشیت/مشخصات SN74LS08؛ تغذیه ۴٫۷۵ تا ۵٫۲۵ ولت</a></p>';
 if(n===25)return '<p class="tech-reference"><a href="https://www.ti.com/lit/ds/symlink/sn5476.pdf" target="_blank" rel="noopener">دیتاشیت رسمی SN74LS76A؛ پایه‌ها، جدول عملکرد و لبه کلاک</a></p>';
 if(n===26)return '<p class="tech-reference"><a href="https://www.ti.com/lit/ds/symlink/sn74hc74.pdf" target="_blank" rel="noopener">دیتاشیت رسمی SN74HC74؛ جدول پایه‌ها، عملکرد و مشخصات الکتریکی</a></p>';
 if(n>=38&&n<=44)return '<p class="tech-reference"><a href="https://docs.arduino.cc/static/c57a658e0f7afad334f6f73e82dfd83d/A000066-full-pinout.pdf" target="_blank" rel="noopener">نقشه پایه‌های رسمی Arduino Uno R3 (PDF، منبع Arduino)</a></p>';
 if(n===36)return '<p class="tech-reference"><a href="https://docs.arduino.cc/resources/pinouts/A000067-full-pinout.pdf" target="_blank" rel="noopener">نقشه پایه‌های رسمی Arduino Mega 2560 (PDF)</a></p>';
 if(n===53)return '<p class="tech-reference"><a href="https://docs.arduino.cc/hardware/uno-rev3/" target="_blank" rel="noopener">مستندات رسمی و شماتیک سخت‌افزاری Arduino Uno R3</a></p>';
 if(n===61)return '<p class="tech-reference"><a href="assets/dht11-uno-wiring.svg" target="_blank">نقشه اتصال ماژول DHT11 به Uno</a> · <a href="assets/hcsr04-uno-wiring.svg" target="_blank">نقشه اتصال HC-SR04 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:Arduino_uno_dht11.jpg" target="_blank" rel="noopener">منبع عکس واقعی DHT11 متصل به Uno</a></p>'; 
 if(n===62)return '<p class="tech-reference"><a href="assets/lcd16x2-uno-wiring.svg" target="_blank">نقشه اتصال LCD 16×2 در حالت موازی</a> · <a href="https://commons.wikimedia.org/wiki/File:16x2_LCD_module_board.jpg" target="_blank" rel="noopener">منبع عکس LCD 16×2</a></p>'; 
 if(n===67)return '<p class="tech-reference"><a href="assets/hcsr04-uno-wiring.svg" target="_blank">نقشه اتصال HC-SR04 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:HC_SR04_Ultrasonic_Module.jpg" target="_blank" rel="noopener">منبع عکس واقعی HC-SR04</a></p>'; 
 if(n===64)return '<p class="tech-reference"><a href="assets/sg90-uno-wiring.svg" target="_blank">نقشه اتصال سروو SG90 به Uno</a> · <a href="https://commons.wikimedia.org/wiki/File:Micro_Servo_Motor_TowerPro_SG90_e_Acess%C3%B3rios.png" target="_blank" rel="noopener">منبع عکس واقعی سروو SG90</a></p>'; 
 if(n===68)return '<p class="tech-reference"><a href="assets/l298n-uno-wiring.svg" target="_blank">نقشه اتصال درایور L298N و دو موتور DC</a> · <a href="https://commons.wikimedia.org/wiki/File:Dosmotorsl298n.jpg" target="_blank" rel="noopener">نمونه شماتیک مرجع در Wikimedia Commons</a></p>';
 return '';
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(list){
 grid.innerHTML='';
 document.getElementById('emptyState').hidden=!!list.length;
 list.forEach(g=>{
  const first=allSlides.find(s=>s.number===g.start);
  const card=document.createElement('article');
  card.className='chapter-card';card.tabIndex=0;
  card.innerHTML=`<img class="chapter-art" src="${art(g.start)}" alt="شماتیک آموزشی ${esc(g.title)}" loading="lazy"><div class="chapter-content"><small>اسلایدهای ${g.start} تا ${g.end}</small><h3>${esc(g.title)}</h3><p>${esc((first?.body||'').replace(/\n/g,' ').slice(0,155))}</p><span class="card-link">مطالعه این فصل ←</span></div>`;
  card.addEventListener('click',()=>openLesson(g.start));
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLesson(g.start)}});
  grid.appendChild(card);
 });
}
function renderBody(raw){
 const lines=raw.split('\n').map(x=>x.trim()).filter(Boolean);
 let out='',i=0;
 while(i<lines.length){
  if(lines[i].startsWith('```')){
   i++;const code=[];while(i<lines.length&&!lines[i].startsWith('```')){code.push(lines[i]);i++;}
   if(i<lines.length)i++;
   out+='<pre class="lesson-code"><code>'+esc(code.join('\n'))+'</code></pre>';continue;
  }
  if(lines[i].includes(' | ')){
   const rows=[];
   while(i<lines.length&&lines[i].includes(' | ')){rows.push(lines[i].split(' | ').map(x=>x.trim()));i++;}
   const width=Math.max(...rows.map(r=>r.length));
   out+='<div class="table-wrap"><table class="lesson-table"><tbody>'+rows.map((r,k)=>'<tr>'+Array.from({length:width},(_,n)=>'<'+(k===0?'th':'td')+'>'+esc(r[n]||'')+'</'+(k===0?'th':'td')+'>').join('')+'</tr>').join('')+'</tbody></table></div>';
   continue;
  }
  if(lines[i].startsWith('•')||lines[i].startsWith('-')){
   const items=[];while(i<lines.length&&(lines[i].startsWith('•')||lines[i].startsWith('-'))){items.push(lines[i].replace(/^[•-]\s*/,''));i++;}
   out+='<ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';continue;
  }
  out+='<p>'+esc(lines[i])+'</p>';i++;
 }
 return out;
}
function openLesson(n){current=allSlides.findIndex(s=>s.number===n);showSlide();dlg.showModal();}
function showSlide(){
 const s=allSlides[current];if(!s)return;
 document.getElementById('dialogKicker').textContent=`بخش ${s.number} از ${allSlides.length}`;
 document.getElementById('dialogTitle').textContent=s.title;
 const body=document.getElementById('dialogBody');
 const imageItems=Array.isArray(s.images)?s.images:[];
 const gallery=imageItems.length?'<div class="lesson-gallery">'+imageItems.map(item=>'<figure class="lesson-figure"><img src="'+esc(item.src)+'" alt="'+esc(item.caption||s.title)+'" loading="lazy"><figcaption>'+esc(item.caption||s.title)+'</figcaption></figure>').join('')+'</div>':'';
 body.innerHTML=gallery+technicalRef(s.number)+renderBody(s.body);
 document.getElementById('prevLesson').disabled=current===0;
 document.getElementById('nextLesson').disabled=current===allSlides.length-1;
}
document.getElementById('dialogClose').onclick=()=>dlg.close();
document.getElementById('prevLesson').onclick=()=>{if(current>0){current--;showSlide()}};
document.getElementById('nextLesson').onclick=()=>{if(current<allSlides.length-1){current++;showSlide()}};
search.addEventListener('input',()=>{
 const q=search.value.trim().toLowerCase();
 render(groups.filter(g=>{
  const ss=allSlides.filter(s=>s.number>=g.start&&s.number<=g.end);
  return(g.title+' '+ss.map(s=>s.title+' '+s.body).join(' ')).toLowerCase().includes(q);
 }));
});
document.getElementById('menuToggle').onclick=()=>document.getElementById('mainNav').classList.toggle('open');
fetch('content.json?v=20261218-13').then(r=>{if(!r.ok)throw new Error('خطا در دریافت محتوای آموزش');return r.json()}).then(data=>{
 allSlides=data.slides;groups=data.groups;render(groups);
 document.querySelector('.hero-meta').innerHTML='<span>'+groups.length+' فصل آموزشی</span><span>'+allSlides.length+' بخش محتوایی</span><span>مناسب هنرجویان</span>';
}).catch(err=>{grid.innerHTML='<p class="load-error">بارگذاری محتوا انجام نشد. صفحه را دوباره بارگذاری کنید.</p>';console.error(err)});
