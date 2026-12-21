$('#gal').innerHTML=demos.map((d,i)=>`<article class="card"><div class="thumb" style="background:${d[3]};color:${d[4]}">${d[1]}</div><b>${d[2]}</b><div class="row"><button class="btn" data-open="${i}">معاينة الموقع</button>${link('أريد موقعًا بأسلوب نموذج: '+d[2],'أريد موقعًا بهذا الأسلوب','btn ghost')}</div></article>`).join('');
const biz={"متجر":["👜","👟","⌚"],"مطعم أو مقهى":["☕","🍰","🥗"],"تعليم":["📚","🎓","💡"],"مقاولات":["🏗️","🏡","📐"],"عيادة":["🩺","🦷","📅"]};
$('#biz').innerHTML=Object.keys(biz).map(k=>`<option>${k}</option>`).join('');
function preview(){
 const c=$('#col').value,k=$('#biz').value,s=$('#sty'),p=$('#prev');
 p.className=s.value;p.style.setProperty('--c',c);
 p.innerHTML=`<header><span>شعارك</span><span>☰</span></header><div class="h"><h3>${k}: أهلًا بعملائك</h3><p>عرّفهم بما يميز مشروعك.</p></div><div class="t">${biz[k].map(x=>`<i>${x}</i>`).join('')}</div>`;
 $('#same').href=wa(`أريد تصميمًا مشابهًا:\nالنشاط: ${k}\nالنمط: ${s.selectedOptions[0].text}\nاللون: ${c}`);$('#same').target='_blank';
}
['col','biz','sty'].forEach(i=>$('#'+i).addEventListener('input',preview));preview();

$('#srv').innerHTML=C.services.map(s=>`<div class="card"><span style="font-size:2rem">${s[0]}</span><h3>${s[1]}</h3><p>${s[2]}</p>${link('أود الاستفسار عن خدمة: '+s[1],'اسأل عن الخدمة','btn ghost')}</div>`).join('');
$('#plans').innerHTML=C.plans.map(p=>`<div class="card" style="${p[0]=='الاحترافية'?'outline:2px solid var(--p)':''}"><h3>${p[0]}</h3><h3 style="color:var(--p)">${p[1]}</h3><ul>${p[2].map(x=>`<li>${x}</li>`).join('')}</ul>${link('أرغب في باقة '+p[0]+' بسعر '+p[1]+'.','اطلب هذه الباقة')}</div>`).join('');
$('#qa').innerHTML=[["كم يستغرق تصميم الموقع؟","يعتمد على عدد الصفحات والوظائف وسرعة تزويدنا بالمحتوى، ونتفق على المدة قبل البدء."],["هل يمكن تعديل التصميم بعد التسليم؟","نعم، وتُحدد تكلفة التعديلات الخارجة عن الجولات المتفق عليها."],["هل يعمل الموقع على الجوال؟","نصمم الموقع ليتجاوب مع الجوال والتابلت والحاسوب."],["هل أمتلك ملفات موقعي بعد التسليم؟","تُحدد ملكية الملفات وتسليمها كتابةً في الاتفاق قبل البدء."],["هل تشمل الأسعار الاستضافة والنطاق؟","لا، تُدفع تكلفتهما وتكلفة الخدمات الخارجية بشكل منفصل."],["هل يمكن طلب تصميم مشابه لأحد النماذج؟","نعم، اختر «أريد موقعًا بهذا الأسلوب» ونكيّفه مع هويتك."],["هل يمكن تصميم موقع وفق هوية مشروعي؟","نعم، نعتمد ألوانك وشعارك وأسلوبك."],["هل يمكن إضافة وظائف خاصة للموقع؟","نعم، بعد دراسة المتطلبات والاتفاق على نطاقها وتكلفتها."],["كيف تتم عملية الدفع؟","نتفق على طريقة الدفع ومواعيده قبل بدء العمل."],["كيف أبدأ طلب تصميم موقع؟","راسلنا عبر واتساب بنبذة عن مشروعك وما تحتاج إليه."]].map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');

$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#links').classList.toggle('open'));
$('#links').onclick=()=>$('#links').classList.remove('open');
if('IntersectionObserver'in window){const o=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');o.unobserve(x.target)}}));all('section:not(.hero) h2').forEach(h=>{h.classList.add('rv');o.observe(h)})}
