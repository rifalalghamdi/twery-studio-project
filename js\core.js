const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const wa=m=>`https://wa.me/${C.phone.replace(/\D/g,'').replace(/^00/,'')}?text=${encodeURIComponent(m)}`;
const link=(m,t,c='btn')=>`<a class="${c}" href="${wa(m)}" target="_blank" rel="noopener">${t}</a>`;
all('[data-c]').forEach(e=>e.textContent=C[e.dataset.c]);
all('[data-wa]').forEach(e=>{e.href=wa(e.dataset.wa);e.target='_blank';e.rel='noopener'});


const demos=[
 ["perf","دار العنبر","متجر عطور فاخر","linear-gradient(135deg,#33200f,#c9a45c)","#fff"],
 ["acad","أكاديمية مدار","أكاديمية تعليمية","linear-gradient(135deg,#2f55d4,#9b6ae8)","#fff"],
 ["cons","ركائز البناء","شركة مقاولات","linear-gradient(90deg,#1d2b33 60%,#a9501c 60%)","#fff"]];

const items={
 perf:[["ليالي العود",450,"رجالي","🏺","عود وعنبر وجلد"],["صقر",380,"رجالي","🧴","خشب الأرز والتوابل"],["ورد الطائف",420,"نسائي","🌹","ورد ومسك أبيض"],["ياسمين",350,"نسائي","🌼","ياسمين وفانيليا"],["صندوق الدار",790,"المجموعات","🎁","ثلاثة عطور مختارة"]],
 acad:[["أساسيات تصميم الواجهات",0,"تصميم","🎨","مدخل عملي للألوان والتخطيط"],["البرمجة بجافاسكربت",0,"برمجة","💻","من المتغيرات إلى التفاعل"],["التسويق بالمحتوى",0,"تسويق","📣","خطة محتوى لمشروعك"],["بايثون للمبتدئين",0,"برمجة","🐍","أساسيات اللغة بأمثلة"]],
 cons:[["فيلا الواحة",0,"سكني","🏡","تصور لفيلا بفناء داخلي وواجهات حجرية"],["برج الأفق",0,"تجاري","🏢","تصور لمبنى مكاتب بواجهة زجاجية"],["مجمع النخيل",0,"تجاري","🏬","تصور لمجمع محلات بممرات مظللة"]]};
const heads={perf:["عطر يروي حكايتك","عطور مستوحاة من العود والورد"],acad:["تعلّم مهارة جديدة","دورات عملية بإيقاعك"],cons:["نبني بأساس متين","تصميم وتنفيذ وإشراف هندسي"]};
let cur,cart=[];

function show(i){
 const [k,name]=demos[i];cur=k;cart=[];
 const cats=['الكل',...new Set(items[k].map(x=>x[2]))];
 let extra='';
 if(k=='perf')extra=`<h3 id="about2">عن الدار</h3><p>دار افتراضية لعطور العود والورد.</p>`;
 if(k=='acad')extra=`<h3 id="about2">عن الأكاديمية</h3><p>أكاديمية افتراضية تقدم دورات عملية.</p><h3>آراء تجريبية (محتوى افتراضي)</h3><p class="card">«مثال توضيحي لشكل عرض رأي متدرب.»</p><h3>التسجيل التجريبي</h3><form id="reg"><label>الاسم<input required></label><button type="button" class="btn" data-send="reg">تسجيل تجريبي</button></form><h3>المدربون (شخصيات افتراضية)</h3><div class="grid">${['👩‍🎨 نورة: التصميم','👨‍💻 سالم: البرمجة','👩‍💼 ريم: التسويق'].map(x=>`<div class="card">${x}</div>`).join('')}</div>`;
 if(k=='cons')extra=`<h3>خدماتنا</h3><p>التصميم المعماري، المقاولات العامة، التشطيب، الإشراف.</p><h3 id="about2">من نحن</h3><p>شركة افتراضية تعرض كيف يمكن تقديم أعمالك بوضوح وثقة.</p><h3>طلب عرض سعر تجريبي</h3><form id="quote"><label>وصف المشروع<input required></label><button type="button" class="btn" data-send="quote">إرسال تجريبي</button></form><p>${link('مرحبًا، أعجبني نموذج ركائز البناء.','تواصل مباشر')}</p>`;
 $('#demo').innerHTML=`<div class="bar"><b>${name} (نموذج تجريبي)</b><span>${k=='perf'?'<button class="btn" data-cart>السلة (<span id="n">0</span>)</button> ':''}<button class="btn ghost" data-go="list">${{perf:'العطور',acad:'الدورات',cons:'المشاريع'}[k]}</button> <button class="btn ghost" data-go="about2">عن النموذج</button> <button class="btn ghost" data-open="${(i+1)%3}">النموذج التالي</button> <button class="btn ghost" data-x>العودة</button></span></div>
 <div class="d ${k}"><div class="banner"><h2>${heads[k][0]}</h2><p>${heads[k][1]}</p></div>
 <h3>${{perf:'العطور',acad:'الدورات',cons:'المشاريع'}[k]}</h3>
 ${k=='acad'?'<input id="q" placeholder="ابحث عن دورة" aria-label="ابحث عن دورة">':''}
 <div class="row">${cats.map(c=>`<button class="btn" data-cat="${c}">${c}</button>`).join('')}</div>
 <div class="grid row" id="list">${items[k].map((x,j)=>`<div class="card" data-g="${x[2]}"><div class="thumb" style="background:${demos[i][3]}" aria-hidden="true">${x[3]}</div><b>${x[0]}</b><p>${x[1]?x[1]+' ريال':x[2]}</p><button class="btn" data-item="${j}">التفاصيل</button></div>`).join('')}</div>
 <p id="none" hidden>لا توجد نتائج. جرّب كلمة أخرى أو اختر «الكل».</p>${extra}<p>${link('أريد موقعًا بأسلوب نموذج: '+demos[i][2],'أريد موقعًا بهذا الأسلوب')}</p></div>`;
 $('#demo').open||$('#demo').showModal();$('#demo').scrollTop=0;
}
let cat='الكل';
function filter(){
 const q=$('#q')?.value.trim()||'';let n=0;
 all('#list>div').forEach(e=>{e.hidden=!((cat=='الكل'||e.dataset.g==cat)&&e.textContent.includes(q));n+=!e.hidden});
 $('#none').hidden=n>0;
}
function info(h){$('#info').innerHTML=h+'<div class="row"><button class="btn" data-x>إغلاق</button></div>';$('#info').open||$('#info').showModal()}
function basket(){$('#n').textContent=cart.length;info(`<h3>سلة تجريبية</h3>${cart.map((x,j)=>`<p>${x[0]}: ${x[1]} ريال <button data-del="${j}">حذف</button></p>`).join('')||'<p>السلة فارغة.</p>'}<b>المجموع: ${cart.reduce((s,x)=>s+x[1],0)} ريال</b><p>لا يوجد دفع حقيقي.</p>`)}

document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.open){cat='الكل';document.body.dataset.multi?location.href=`demo-${demos[d.open][0]}.html`:show(+d.open)}
 if(d.go)$('#'+d.go).scrollIntoView();
 if(d.send){const f=$('#'+d.send);if(!f.reportValidity())return;if(d.send=='ask'){const v=new FormData(f);info(`<p>رسالتك جاهزة. لن تُرسل إلا بعد موافقتك في واتساب.</p>${link(`الاسم: ${v.get('n')}\nنوع المشروع: ${v.get('t')}\n${v.get('m')}`,'فتح واتساب')}`)}else{f.reset();info('<p>تم بنجاح (تجريبيًا). لم تُرسل أي بيانات.</p>')}}
 if('x'in d)b.closest('dialog').close();
 if(d.cat){cat=d.cat;filter()}
 if(d.item){const x=items[cur][d.item];info(`<h3>${x[3]} ${x[0]}</h3><p>${x[4]}</p>${cur=='perf'?`<b>${x[1]} ريال</b><br><button class="btn" data-add="${d.item}">أضف إلى السلة</button>`:cur=='acad'?'<button class="btn" data-reg>تسجيل تجريبي</button>':''}`)}
 if(d.add){cart.push(items.perf[d.add]);basket()}
 if('cart'in d)basket();
 if(d.del){cart.splice(d.del,1);basket()}
 if('reg'in d)info('<p>تم التسجيل تجريبيًا. لم تُرسل أي بيانات.</p>');
});
document.addEventListener('input',e=>{if(e.target.id=='q')filter()});
document.addEventListener('submit',e=>e.preventDefault());
