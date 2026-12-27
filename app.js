{
/* ---------- texts: [Russian, Hebrew, English] ---------- */
const TX={
 w1:['Иврит,','העברית','The Hebrew'],w2:['который нужен на работе','שצריך בעבודה','you need at work'],w3:['Короткие уроки: слушаю, повторяю, говорю.','שיעורים קצרים: מקשיבים, חוזרים, מדברים.','Short lessons: listen, repeat, speak.'],w4:['Начнём','מתחילים','Let’s start'],
 locked:['Закрыт','נעול','Locked'],first:['Сначала закончите урок','קודם מסיימים את שיעור','First finish lesson'],
 tH:['Главная','בית','Home'],tL:['Уроки','שיעורים','Lessons'],tJ:['Моя неделя','השבוע שלי','My week'],tM:['Профиль','אני','Me'],
 way:['Мой путь','הדרך שלי','My path'],all:['Все уроки','לכל השיעורים','See all'],of:['из','מתוך','of'],left:['Уроков до теста','שיעורים עד המבחן','Lessons until the test'],ready:['Пора пройти тест','אפשר לגשת למבחן','Ready for the test'],
 wd:['Дней с уроками','ימי לימוד','Days learning'],from:['Записка от подруги','פתק מהחברה הישראלית','A note from your Israeli friend'],n1:['Вы стали ещё ближе к разговору с Рахелью.','עוד קצת, ותדברי עם רחל בעברית.','You’re closer to talking with Rachel.'],n0:['Начнём с маленького шага.','נתחיל מצעד קטן.','Let’s start with one small step.'],
 n1t:['Дальше вас ждёт урок','השיעור הבא שמחכה לך:','Next up is'],n0t:['Попробуйте урок','אפשר להתחיל עם','You could begin with'],re:['Повторить','לחזור על שיעור','Review'],mine:['Я уже умею сказать','אני כבר יודעת להגיד','I can already say'],mine0:['После первого урока здесь появятся ваши фразы.','אחרי השיעור הראשון יופיעו כאן המשפטים שלך.','Your sentences will appear here after the first lesson.'],
 rate:['Скорость речи','מהירות ההקראה','Speaking speed'],notyet:['Ещё не пройден','עוד לא נעשה','Not taken yet'],go:['Начать','להתחיל','Start'],units:['Занятия','יחידות','Units'],
 app:['Иврит для работы','עברית לעבודה','Hebrew for work'],pts:['очков','נקודות','points'],slow:['Медленно','לאט','Slow'],norm:['Обычно','רגיל','Normal'],
 q1:['Что я еду делать в Израиле?','מה אני הולכת לעשות בארץ?','What will I be doing in Israel?'],q2:['Когда я приезжаю?','מתי אני מגיעה?','When do I arrive?'],
 hi:['Здравствуйте! Два вопроса, и ваш план готов.','שלום! שתי שאלות, והתוכנית שלך מוכנה.','Hello! Two questions and your plan is ready.'],
 soon:['скоро','בקרוב','soon'],start:['Начать урок','להתחיל שיעור','Start lesson'],next:['Дальше','הלאה','Continue'],back:['Назад','חזרה','Back'],
 plan:['Мой план','התוכנית שלי','My plan'],change:['Изменить','לשנות','Change'],weeks:['недель','שבועות','weeks'],perday:['занятий в день','יחידות ביום','Units a day'],
 today:['Сегодня','היום','Today'],lesson:['Урок','שיעור','Lesson'],test:['Тест: уроки 1–10','מבחן: שיעורים \u20661–10\u2069','Test: lessons 1–10'],
 best:['Лучший результат','התוצאה הטובה ביותר','Best score'],life:['Жизнь в Израиле','החיים בארץ','Life in Israel'],
 lifeT:['20 общих уроков: магазин, врач, виза, зарплата, Битуах Леуми.','20 שיעורים כלליים: סופר, רופא, ויזה, שכר, ביטוח לאומי.','20 general lessons: shops, doctors, visa, pay, National Insurance.'],
 words:['Новые слова','מילים חדשות','New words'],wordsT:['Послушайте слово и повторите его вслух.','הקשיבי למילה וחזרי עליה בקול.','Listen to each word and repeat it aloud.'],
 dlg:['Диалог','דיאלוג','Dialogue'],dlgT:['Послушайте весь разговор. Потом нажимайте на каждую фразу.','הקשיבי לכל השיחה, ואחר כך לכל משפט בנפרד.','Listen to the whole conversation, then to each line.'],
 hear:['Что вы слышите?','מה שמעת?','What do you hear?'],hearT:['Текста нет, только слушайте.','אין טקסט, רק מקשיבים.','No text here, just listen.'],
 reply:['Что ответить Рахели?','מה עונים לרחל?','What do you say to Rachel?'],showT:['Показать перевод','להראות תרגום','Show translation'],
 speak:['Скажите вслух','אומרים בקול','Say it aloud'],speakT:['Послушайте, нажмите на микрофон и повторите. Идеальный акцент не нужен.','הקשיבי, לחצי על המיקרופון וחזרי. לא צריך מבטא מושלם.','Listen, tap the microphone and repeat. Your accent doesn’t have to be perfect.'],
 did:['Получилось','הצלחתי','I did it'],ok:['Правильно!','נכון!','Correct!'],no:['Не совсем. Этот вопрос вернётся ещё раз.','לא בדיוק. השאלה תחזור שוב.','Not quite. This question will come back.'],
 oops:['Ничего, бывает!','לא נורא!','No worries!'],bravo:['Молодец!','כל הכבוד!','Well done!'],again:['Ещё разок!','עוד פעם!','One more time!'],
 done:['Урок пройден!','סיימת את השיעור!','Lesson complete!'],doneT:['Попробуйте сказать это сегодня:','נסי להגיד את זה היום:','Try saying this today:'],list:['К урокам','לכל השיעורים','Back to lessons'],
 res:['Результат теста','תוצאת המבחן','Test result'],pass:['Тест сдан!','עברת את המבחן!','You passed!'],fail:['Нужно 80%. Повторите уроки и попробуйте ещё раз.','צריך 80%. חזרי על השיעורים ונסי שוב.','You need 80%. Review the lessons and try again.'],
 testT:['12 вопросов без подсказок. Чтобы сдать, нужно 80%.','12 שאלות בלי רמזים. כדי לעבור צריך 80%.','12 questions without hints. You need 80% to pass.'],
 heard:['Услышали: ','שמעתי: ','I heard: '],nomic:['Микрофон здесь недоступен. Скажите вслух и нажмите «Получилось».','אין כאן מיקרופון. אמרי בקול ולחצי "הצלחתי".','No microphone here. Say it aloud and tap “I did it”.'],
 none:['Ничего не слышно. Попробуйте ещё раз.','לא שמעתי. נסי שוב.','I didn’t hear anything. Try again.'],noaud:['На этом устройстве нет голоса на иврите.','אין במכשיר הזה קול בעברית.','This device has no Hebrew voice.'],
 rachel:['Рахель','רחל','Rachel'],you:['Алина (вы)','אלינה (את)','Alina (you)'],listen:['Прослушать','להשמיע','Listen'],mic:['Сказать','להקליט','Speak'],close:['Выйти к урокам','יציאה לשיעורים','Exit to lessons'],
 note:['Приложение учит языку и не заменяет врача или курс первой помощи. Скорая помощь: 101. Прогресс хранится только на этом устройстве.','האפליקציה מלמדת שפה ולא מחליפה רופא או קורס עזרה ראשונה. מד״א: 101. ההתקדמות נשמרת רק במכשיר הזה.','This app teaches language and does not replace a doctor or a first-aid course. Ambulance: 101. Progress is saved only on this device.']};
const JOBS=[['Ухаживать за пожилыми','לטפל במבוגרים','Care for older people'],['Работать на стройке','לעבוד בבנייה','Work in construction'],['Работать в уборке','לעבוד בניקיון','Work in cleaning'],['Работать в отеле','לעבוד במלון','Work in a hotel'],['Работать в сельском хозяйстве','לעבוד בחקלאות','Work in farming'],['Работать в ресторане','לעבוד במסעדה','Work in a restaurant'],['Работать на заводе','לעבוד במפעל','Work in a factory']];
const TRACK=[ // text, weeks, units a day
 [['Через 3 месяца или позже','בעוד 3 חודשים ומעלה','In 3 months or later'],12,'1'],[['Через 2 месяца','בעוד חודשיים','In 2 months'],8,'1–2'],
 [['Через полтора месяца','בעוד חודש וחצי','In a month and a half'],6,'2'],[['Я уже в Израиле','אני כבר בארץ','I’m already in Israel'],6,'2']];
const LANGS=['ru','he','en'],STEPS=['words','dlg','hear','hearS','reply','speak','end'];

/* ---------- state ---------- */
const KEY='hebcare2',$=i=>document.getElementById(i),app=$('app'),foot=$('foot');
let S={lang:'ru',track:null,xp:0,done:[],days:{},tests:[],slow:false};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null'),o=JSON.parse(localStorage.getItem('hebcare1')||'null');
 if(s)Object.assign(S,s);else if(o){S.xp=o.xp|0;S.slow=!!o.slow;if(o.done)S.done=[0]}}catch(e){}
let V={view:'home',l:0,step:0,qs:[],i:0,ans:null,hint:false,right:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const L=()=>LANGS.indexOf(S.lang),t=k=>TX[k][L()],tl=o=>o[S.lang];
const day=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};

/* ---------- lesson data ---------- */
// the Hebrew interface shows English translations and transcription
const P=(str,who)=>{const [he,tr,te,ru,en]=str.split('|'),r=S.lang==='ru';return{who,he,tr:r?tr:te,m:r?ru:en}};
const word=(l,i)=>P(LESSONS[l].w[i],'a'),line=(l,i)=>{const s=LESSONS[l].d[i];return P(s.slice(2),s[0])};
const at=(l,ref)=>{if(typeof ref==='number')return line(l,ref);const [a,b]=ref.split('.');return line(a-1,+b)};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// expression that fits the Hebrew line
const feel=h=>/כואב|סחרחורת|הרגל שלי/.test(h)?4:/עייפה|לישון|לילה טוב/.test(h)?3:/חלשה|לא |מפחדת|קר לי|אל תסתכלי/.test(h)?2:/תודה|טוב|טעים|שלום|מצוין|בטח|הנה/.test(h)?1:0;
const range=n=>[...Array(n).keys()];
// a question holds references, so it survives a change of language
const hearQ=(k,l,i)=>{const n=LESSONS[l][k].length;return{t:'hear',k,l,i,o:mix([i,...mix(range(n).filter(x=>x!==i)).slice(0,2)])}};
const replyQ=(l,q)=>({t:'reply',l,p:q[0],r:q[1],o:mix([q[1],...q[2]])});
const build=(k,l)=>k==='hear'?mix(range(LESSONS[l].w.length)).map(i=>hearQ('w',l,i)):k==='hearS'?mix(range(LESSONS[l].d.length)).slice(0,5).map(i=>hearQ('d',l,i)):mix(LESSONS[l].q).map(q=>replyQ(l,q));
const buildTest=()=>mix([...range(10).map(l=>l%2?hearQ('d',l,Math.random()*LESSONS[l].d.length|0):replyQ(l,mix(LESSONS[l].q)[0])),hearQ('w',6,2),hearQ('w',9,4)]);
const get=(q,i)=>q.t==='reply'?at(q.l,i):q.k==='w'?word(q.l,i):line(q.l,i);
const good=q=>q.t==='reply'?q.r:q.i;

/* ---------- sound ---------- */
let tts=null,dict=null,turn=0;
const VOICE={r:'rounded',a:'airy'};
// Claude's voice reads everything (the user's choice); the device's native voice is only the fallback.
let VS=[];const SS=window.speechSynthesis,loadV=()=>{VS=SS?.getVoices()||[]};loadV();SS?.addEventListener?.('voiceschanged',loadV);
const IS={he:/^(he|iw)\b/i,ru:/^ru\b/i,en:/^en\b/i},LOC={he:'he-IL',ru:'ru-RU',en:'en-US'};
const native=l=>VS.filter(v=>IS[l].test(v.lang.replace('_','-'))).map(v=>[v,(/premium|enhanced|natural|neural|siri/i.test(v.name)?4:0)+(/google|online/i.test(v.name)?2:0)+(/carmit|milena|samantha|en-us/i.test(v.name+" "+v.lang)?1:0)]).sort((x,y)=>y[1]-x[1])[0]?.[0];
async function device(text,l,who){
 if(!SS)return false;for(let n=0;n<12&&!VS.length;n++){await new Promise(r=>setTimeout(r,100));loadV()}
 const v=native(l);if(!v)return false;
 return new Promise(res=>{SS.cancel();const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=LOC[l];u.rate=S.slow?.65:.9;u.pitch=who==='r'?.85:1.08;
  const end=ok=>{clearTimeout(c);res(ok)},c=setTimeout(()=>end(false),12000);u.onend=()=>end(true);u.onerror=e=>end(/interrupt|cancel/.test(e.error||''));SS.speak(u)})}
async function claudeV(text,l,who){
 if(!tts)return false;try{await tts.speak(text,{language:l,rate:S.slow?.7:1,voice:VOICE[who]||'airy'});return true}catch(e){return /stop|replac|cancel|abort/i.test(e?.code||'')}}
async function voice(p){const l=p.l||'he',me=turn;return await claudeV(p.he,l,p.who)||(me===turn?device(p.he,l,p.who):true)}
// the translation, in its own language
const own=(p,b)=>say([{he:p.m,l:S.lang==='ru'?'ru':'en',who:p.who}],b);
async function say(list,btn,each){
 const me=++turn;document.querySelectorAll('.play.on,.ru.on,.pin.on,.say1.on').forEach(b=>b.classList.remove('on'));btn?.classList.add('on');fmood('talk');
 let ok=true;for(let i=0;i<list.length&&me===turn&&ok;i++){each?.(i);ok=await voice(list[i])}
 if(me!==turn)return;each?.(-1);btn?.classList.remove('on');toast(ok?null:t('noaud'));fmood('idle')}
function hush(){turn++;try{tts?.stop()}catch(e){}window.speechSynthesis?.cancel()}

/* ---------- microphone ---------- */
let mic=null,on=false,heard='';
const norm=s=>s.replace(/[^\u05D0-\u05EA]/g,'');
function lev(a,b){const d=range(b.length+1);for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const x=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=x}}return d[b.length]}
function wire(){
 dict.onPartial(({text})=>{if(mic)mic.out.textContent=t('heard')+text});dict.onFinal(({text})=>{heard+=' '+text});
 dict.onState(({state})=>{on=state==='listening';if(!mic)return;mic.btn.classList.toggle('on',on);if(state!=='idle')return;
  const {he,out}=mic,h=heard.trim(),a=norm(h),b=norm(he);mic=null;if(!h){out.textContent=t('none');return}
  const ok=a&&1-lev(a,b)/Math.max(a.length,b.length)>.6;out.className='fb '+(ok?'ok':'no');out.textContent=t('heard')+h;
  if(ok){gain(5);toast(t('bravo'));fmood('jump',2000)}else{toast(t('again'));fmood('think',2000)}})}
function listen(he,btn,out){
 if(!dict){out.textContent=t('nomic');return}if(on){dict.stop().catch(()=>{});return}
 hush();heard='';mic={he,btn,out};out.className='fb';dict.start().catch(()=>{mic=null;btn.classList.remove('on');out.textContent=t('nomic')});
 setTimeout(()=>{if(on)dict.stop().catch(()=>{})},6000)}

/* ---------- friend and messages ---------- */
let sT=0;$('name').onclick=()=>go('welcome');
function toast(msg){if(!msg)return;$('say').textContent=msg;$('say').classList.add('on');clearTimeout(sT);sT=setTimeout(()=>$('say').classList.remove('on'),2600)}
const FR='talk look ask idle wow think oops blink wink jump star rest'.split(' ');FR.forEach(k=>{new Image().src='m/f-'+k+'.webp'});
const fr=(k,c='')=>`<img class="fr ${c}" src="m/f-${k}.webp" alt="">`;let fT=0;
function fmood(k,ms){const set=k=>document.querySelectorAll('.fr:not(.still)').forEach(i=>{i.src='m/f-'+k+'.webp'});set(k);clearTimeout(fT);if(ms)fT=setTimeout(()=>set('idle'),ms)}
setInterval(()=>document.querySelectorAll('.fr:not(.still)').forEach(i=>{if(i.src.endsWith('/f-idle.webp')){i.src='m/f-blink.webp';setTimeout(()=>{if(i.src.endsWith('/f-blink.webp'))i.src='m/f-idle.webp'},260)}}),5300);

/* ---------- views ---------- */
const PLAY=ART.icon(0),MIC=ART.icon(1);
const play=(a,big)=>`<button class="play ${big?'':'sm'}" ${a} aria-label="${t('listen')}">${PLAY}</button>`;
const micB=a=>`<button class="play sm mic" ${a} aria-label="${t('mic')}">${MIC}</button>`;
const each=(s,f)=>app.querySelectorAll(s).forEach(f);

// opening screen: one scene, one button. Shown before the plan exists, and from the app name
function welcome(){
 $('heroBox').innerHTML=`<div class="stage"><div class="fit">${ART.scene(0)}</div></div><div class="panel glass"><h2>${t('w1')}<i>${t('w2')}</i></h2><p>${t('w3')}</p><button class="big go" id="wgo">${t('w4')}</button></div>`;
 app.innerHTML='';$('wgo').onclick=()=>go(S.track===null?'setup':'home')}

function setup(){
 $('heroBox').innerHTML='';
 app.innerHTML=`<div class="meet"><div class="bubble">${t('hi')}</div><div class="duo">${fr('wink','still')}</div></div><h3>${t('q1')}</h3><div class="opts jobs">${JOBS.map((j,i)=>`<button class="opt ${i?'':'pick'}" ${i?'disabled':'aria-pressed="true"'}>${ART.job(i)}<span>${j[L()]}${i?` <small>${t('soon')}</small>`:''}</span></button>`).join('')}</div>
 <h3>${t('q2')}</h3><div class="opts">${TRACK.map((x,i)=>`<button class="opt ${S.track===i?'pick':''}" data-t="${i}">${x[0][L()]}<br><small>${x[1]} ${t('weeks')} · ${t('perday')}: <bdi dir="ltr">${x[2]}</bdi></small></button>`).join('')}</div>`;
 each('[data-t]',b=>b.onclick=()=>{S.track=+b.dataset.t;save();go('home');toast(t('bravo'))})}

// tappable words on each scene: x%, y%, lesson, word, label side
const PINS=[[[58,53,0,3],[36,64,0,2]],[[45,66,8,2],[72,61,1,3,'r']],[[48,67,2,1],[27,73,2,2],[71,73,2,3]],[[65,52,3,5],[30,68,3,3,'l']],[[42,58,4,0],[69,53,8,2,'r']],[[45,66,5,3],[66,46,5,5,'r']],[[64,74,6,2,'l'],[54,9,6,0,'dn r']],[[76,46,7,0,'r'],[56,68,5,2]],[[73,58,8,1,'r'],[36,54,8,2,'r']],[[62,36,9,1],[52,65,8,2]]];
const pins=l=>`<div class="fit">${ART.scene(l)}${PINS[l].map(([x,y,a,b,c],n)=>{const w=word(a,b);return `<button class="pin ${c||''}" data-pin="${a}.${b}" style="left:${x}%;top:${y}%;--pc:${['#5b8fe8','#e39a2c','#4fa87f','#a07be0'][n]}"><span><b class="he">${w.he}</b><bdi>${w.m}</bdi></span></button>`}).join('')}</div>`;
const pinOn=()=>document.querySelectorAll('[data-pin]').forEach(b=>b.onclick=()=>{const [a,i]=b.dataset.pin.split('.');say([word(+a,+i)],b)});
const doneN=()=>LESSONS.filter((_,i)=>S.done.includes(i)).length,cur=()=>{const n=LESSONS.findIndex((_,i)=>!S.done.includes(i));return n<0?0:n};
const mark=i=>S.done.includes(i)?'done':i===cur()?'cur':'';
const stripe=(p,c='')=>`<span class="stripe ${c}"><i style="width:${Math.max(3,Math.min(100,p))}%"></i></span>`;
// a lesson opens once the one before it is done
const nextL=()=>LESSONS.findIndex((_,i)=>!S.done.includes(i)),can=i=>!!LESSONS[i]&&(S.done.includes(i)||i===nextL());
const lessonBtns=()=>each('[data-l]',b=>b.onclick=()=>{const i=+b.dataset.l;if(can(i))open(i);else toast(LESSONS[i]?`${t('first')} ${nextL()+1}`:t('soon'))});
const tryTest=()=>nextL()<0?startTest():toast(`${t('first')} ${nextL()+1}`);

// the winding path: lessons sit left and right of a road, the friend stands just before the next stop
function trail(){
 const nx=nextL(),stops=[];GROUPS.forEach(([a,b,g])=>{for(let i=a;i<b;i++){stops.push({i,g:i===a?g:null});if(i===LESSONS.length-1)stops.push({test:1})}});
 let y=0,px=50,seg='',out='';const now=stops.findIndex(s=>nx<0?s.test:s.i===nx);
 stops.forEach((s,k)=>{
  const h=s.g?(k?246:186):142,y0=y,x=k%2?77:23;y+=h;const past=k<=now,d=`M${px} ${y0}C${px} ${y0+h*.6} ${x} ${y-h*.6} ${x} ${y}`;
  seg+=`<path class="rd ${past?'on':''}" d="${d}"/><path class="ds" d="${d}"/>`;
  const at=u=>{const v=1-u;return[v*v*v*px+3*v*v*u*px+3*v*u*u*x+u*u*u*x,v*v*v*y0+3*v*v*u*(y0+h*.6)+3*v*u*u*(y-h*.6)+u*u*u*y]};
  if(s.g)out+=`<h4 class="stop" style="top:${y0+(k?62:20)}px"><span>${tl(s.g)}</span></h4>`;
  const L=s.test?null:LESSONS[s.i],done=!s.test&&S.done.includes(s.i),cu=k===now,lk=!done&&!cu;
  out+=`<button class="nd ${done?'done':cu?'cur':'lk'} ${k%2?'b':'a'}" ${s.test?'data-test':`data-l="${s.i}"`} ${lk?'aria-disabled="true"':''} style="top:${y}px"><span class="ci">${s.test?ART.icon(3):lk?ART.icon(4):ART.thumb(s.i)}</span>${done?`<span class="bd">${ART.icon(5)}</span>`:lk&&s.test?`<span class="bd">${ART.icon(4)}</span>`:''}<span class="tx"><b>${s.test?t('test'):lk?`${t('lesson')} ${s.i+1}`:tl(L.t)}</b><small>${s.test?(best()===null?t('notyet'):`${t('best')}: ${best()}%`):lk?t(L?'locked':'soon'):`${t('lesson')} ${s.i+1}`}</small>${cu?`<em>${t('go')}</em>`:''}</span></button>`;
  if(cu){const [fx,fy]=at(s.g?.66:.5);out+=`<span class="wk" style="inset-inline-start:${fx}%;top:${fy}px">${fr('look','still')}</span>`}
  px=x});
 const H=y+90;return `<div class="trail" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${seg}</svg>${out}</div>`}
const startTest=()=>{hush();V={view:'test',l:0,step:0,qs:buildTest(),i:0,ans:null,hint:false,right:0};render();scrollTo(0,0)};
const best=()=>S.tests.length?Math.max(...S.tests.map(x=>x.p)):null;

function home(){
 const c=cur(),d=doneN(),N=LESSONS.length,did=S.days[day()]||0,T=TRACK[S.track],goal=+T[2].at(-1);
 $('heroBox').innerHTML=`<div class="lvl glass"><div><p><span>${t('way')}</span><bdi dir="ltr">${d} / ${N}</bdi></p>${stripe(d/N*100,'knob')}</div><span class="av"><img src="m/f-idle.webp" alt=""></span></div>
 <div class="stage">${pins(c)}</div><div class="panel glass"><h2>${tl(LESSONS[c].t)}<i>${t('lesson')} ${c+1}</i></h2><button class="big go" id="go">${t('start')}</button></div>`;
 app.innerHTML=`<div class="goal"><span class="bx" style="background:var(--sun)">${ART.icon(2)}</span><div><p><span>${t('today')}</span><bdi dir="ltr">${did} / ${T[2]}</bdi></p>${stripe(did/goal*100).replace('class="stripe','style="--c:#c98a1e;--c2:#f3d48f" class="stripe')}</div></div>${trail()}`;
 $('go').onclick=()=>open(c);each('[data-test]',b=>b.onclick=tryTest);pinOn();lessonBtns()}

// one category as a short stretch of road: three stops a row, turning back like a board
function board(a,b){
 const nx=nextL(),X=b-a===4?[30,70]:[20,50,80],W=X.length,RH=146;let seg='',out='',p=null;
 range(b-a).forEach(k=>{const i=a+k,r=k/W|0,c=r%2?W-1-k%W:k%W,x=X[c],y=48+r*RH+(c===1?18:0),cu=i===nx,done=S.done.includes(i)&&!!LESSONS[i],op=can(i);
  if(p){const m=(p[0]+x)/2,d=p[2]===r?`M${p[0]} ${p[1]}C${m} ${p[1]} ${m} ${y} ${x} ${y}`:`M${p[0]} ${p[1]}C${x>50?x+27:x-27} ${p[1]} ${x>50?x+27:x-27} ${y} ${x} ${y}`;seg+=`<path class="rd ${op?'on':''}" d="${d}"/><path class="ds" d="${d}"/>`}
  p=[x,y,r];
  out+=`<button class="st ${done?'done':cu?'cur':'lk'}" data-l="${i}" ${op?'':'aria-disabled="true"'} style="inset-inline-start:${x}%;top:${y}px"><span class="ci">${op?ART.thumb(i):ART.icon(4)}</span>${done?`<span class="bd">${ART.icon(5)}</span>`:''}<b>${op?tl(LESSONS[i].t):`${t('lesson')} ${i+1}`}</b><small>${op?`${t('lesson')} ${i+1}`:t(LESSONS[i]?'locked':'soon')}</small></button>`});
 const H=48+((b-a-1)/W|0)*RH+112;return `<div class="board" style="height:${H}px"><svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${seg}</svg>${out}</div>`}

function lessons(){
 $('heroBox').innerHTML='';const b0=best();
 app.innerHTML=`<h3>${t('tL')}<i>${doneN()} ${t('of')} ${LESSONS.length}</i></h3>`+GROUPS.map(([a,b,g])=>`<section class="cat"><div class="hd"><h4>${tl(g)}</h4><bdi dir="ltr">${range(b-a).filter(x=>S.done.includes(a+x)).length} / ${b-a}</bdi></div>${board(a,b)}</section>`+
 (a<10&&b>=10?`<button class="testb" id="test">${ART.icon(3)}<span>${t('test')}${b0===null?'':`<small>${t('best')}: ${b0}%</small>`}</span></button>`:'')).join('')+
 `<div class="hd"><h4>${t('life')}</h4></div><div class="rows"><div class="row1">${ART.icon(4)}<span>${t('lifeT')}</span><small>${t('soon')}</small></div></div>`;
 $('test').onclick=tryTest;lessonBtns()}

// the last seven days, from the saved record
const dkey=i=>{const d=new Date();d.setDate(d.getDate()-6+i);return[S.days[d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()]||0,d]};
const week=h=>`<div class="week">${h?`<p>${h}</p>`:''}<div>${range(7).map(i=>{const [n,d]=dkey(i);return `<div><span class="${n?'hit':''} ${i===6?'now':''}">${n?ART.icon(2):''}</span>${d.toLocaleDateString(S.lang,{weekday:'narrow'})}</div>`}).join('')}</div></div>`;
function journal(){
 const W=range(7).map(i=>dkey(i)[0]),days=W.filter(Boolean).length,units=W.reduce((a,b)=>a+b,0),D=LESSONS.map((_,i)=>i).filter(i=>S.done.includes(i)),last=S.done.filter(i=>LESSONS[i]).at(-1),c=cur();
 const Q=D.flatMap(i=>LESSONS[i].s.slice(0,2).map(k=>[i,k]));
 $('heroBox').innerHTML='';
 app.innerHTML=`<h3>${t('tJ')}</h3>${week(`${t('wd')}: ${days} · ${t('units')}: ${units}`)}
 <div class="letter"><div class="by">${fr('idle')}<span>${t('from')}</span></div><h3>${t(days?'n1':'n0')}</h3><p>${t(days?'n1t':'n0t')} «${tl(LESSONS[c].t)}».</p><div class="row"><button class="big" id="jgo">${t('start')}</button>${last===undefined?'':`<button class="big lt" id="jre">${t('re')}</button>`}</div></div>
 <div class="hd"><h4>${t('mine')}</h4></div>${Q.length?`<div class="slide">${Q.map(([i,k])=>{const x=line(i,k);return `<button class="say1" data-q="${i}.${k}"><b class="he">${x.he}</b><span class="trc">${x.tr}</span><span dir="auto">${x.m}</span><small>${t('lesson')} ${i+1}</small></button>`}).join('')}</div>`:`<div class="rows"><div class="row1"><span>${t('mine0')}</span></div></div>`}`;
 $('jgo').onclick=()=>open(c);if($('jre'))$('jre').onclick=()=>open(last);each('[data-q]',b=>b.onclick=()=>{const [i,k]=b.dataset.q.split('.');say([line(+i,+k)],b)})}

function me(){
 const T=TRACK[S.track],b0=best();$('heroBox').innerHTML='';
 app.innerHTML=`<div class="who2"><span class="chip glass">${ART.icon(2)}${S.xp} ${t('pts')}</span>${fr('wink','still')}</div>
 <h3>${t('plan')}<i>${T[1]} ${t('weeks')}</i></h3><div class="rows"><button class="set" id="chg"><span>${T[0][L()]}<small>${JOBS[0][L()]}</small></span><u>${t('change')}</u></button><button class="set" id="spd"><span>${t('rate')}</span><u>${t(S.slow?'slow':'norm')}</u></button><button class="set" id="tst"><span>${t('test')}<small>${b0===null?t('notyet'):`${t('best')}: ${b0}%`}</small></span><u>${t('go')}</u></button></div><p class="note">${t('note')}</p>`;
 $('chg').onclick=()=>go('setup');$('spd').onclick=()=>{S.slow=!S.slow;save();render()};$('tst').onclick=tryTest}

const NAV=[['home','tH','<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'],['lessons','tL','<path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-13c-3-.5-6 0-8 1.500zM12 6v13"/>'],['journal','tJ','<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>'],['me','tM','<circle cx="12" cy="8" r="4"/><path d="M4.500 20c.8-4 4-6 7.500-6s6.700 2 7.500 6"/>']];
function nav(){const b=NAV.map(([v,k,p])=>`<button data-v="${v}" aria-label="${t(k)}" ${V.view===v?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg><em>${t(k)}</em></button>`);
 $('tabs').innerHTML=S.track===null?'':`<div class="glass"><span>${b[0]}${b[1]}</span><span>${b[2]}</span><span>${b[3]}</span></div>`;$('tabs').querySelectorAll('button').forEach(x=>x.onclick=()=>go(x.dataset.v))}
const go=v=>{hush();V.view=v;render();scrollTo(0,0)};
function open(l){hush();V={view:'lesson',l,step:0,qs:[],i:0,ans:null,hint:false,right:0};render();scrollTo(0,0)}

const bar=(p,label)=>`<div class="prog"><button class="ghost" id="close" aria-label="${t('close')}">✕</button><div class="bar"><i style="width:${p}%"></i></div></div><p class="step">${label}</p>`;
const tip=k=>`<div class="voice">${fr('idle')}<p>${t(k)}</p></div>`;

function quiz(top){
 const q=V.qs[V.i],right=good(q),rep=q.t==='reply',test=V.view==='test',p=get(q,rep?q.p:q.i),done=V.ans!==null;
 app.innerHTML=top+`<h3>${t(rep?'reply':'hear')}</h3><div class="q">${rep?ART.face('r',feel(p.he)):fr(done&&!test?(q.o[V.ans]===right?'jump':'oops'):'ask','ask')}${play('id="qp"',1)}
 ${rep?`<div class="he">${p.he}</div>${test?'':`<p class="hint">${V.hint||done?p.m:`<button class="ghost" id="hint">${t('showT')}</button>`}</p>`}`:`<p class="hint">${done&&!test?`<span class="he">${p.he}</span><br>${p.tr}`:t('hearT')}</p>`}
 <div class="opts ${q.k==='w'?'pics':''}">${q.o.map((o,i)=>{const x=get(q,o);return `<button class="opt ${done?(test?(V.ans===i?'pick':''):o===right?'ok':V.ans===i?'no':''):''}" data-o="${i}">${rep?`<span class="he">${x.he}</span><br><small>${x.tr}${done&&!test?' · '+x.m:''}</small>`:(q.k==='w'?ART.word(q.l,o):'')+x.m}</button>`}).join('')}</div>
 <p class="fb ${done&&!test?(q.o[V.ans]===right?'ok':'no'):''}" role="status">${done&&!test?t(q.o[V.ans]===right?'ok':'no'):''}</p></div>`;
 $('qp').onclick=e=>say([p],e.currentTarget);if($('hint'))$('hint').onclick=()=>{V.hint=true;render()};
 each('[data-o]',b=>b.onclick=()=>{if(V.ans!==null)return;V.ans=+b.dataset.o;const ok=q.o[V.ans]===right;hush();
  if(test)V.right+=ok;else if(ok)gain(q.re?3:10);else V.qs.push({...q,o:mix(q.o),re:1});
  render();if(!test){if(rep){const me=turn;setTimeout(()=>{if(me===turn)say([get(q,right)])},1500)}}});
 $('next').disabled=!done}

function lesson(){
 const k=STEPS[V.step],D=LESSONS[V.l],top=bar(V.step/(STEPS.length-1)*100,['words','dlg'].includes(k)?`${t('lesson')} ${V.l+1}`:`${t('lesson')} ${V.l+1} · ${tl(D.t)}`);
 $('back').style.visibility=V.step&&k!=='end'?'visible':'hidden';
 if(k==='words'){
  app.innerHTML=top+`<h3>${t('words')}<i>${tl(D.t)}</i></h3>${D.n?`<p class="warn">${tl(D.n)}</p>`:''}${tip('wordsT')}<div class="cards">${D.w.map((_,i)=>{const w=word(V.l,i);
   return `<div class="wc">${ART.word(V.l,i)}<span class="he">${w.he}</span><span class="tr">${w.tr}</span><button class="ru" data-ow="${i}">${w.m}</button><div class="row">${play(`data-w="${i}"`)}${micB(`data-m="${i}"`)}</div><div class="fb" id="f${i}"></div></div>`}).join('')}</div>`;
  each('[data-ow]',b=>b.onclick=()=>own(word(V.l,+b.dataset.ow),b));
  each('[data-w]',b=>b.onclick=()=>{say([word(V.l,+b.dataset.w)],b);b.closest('.wc').classList.add('heard')});each('[data-m]',b=>b.onclick=()=>listen(word(V.l,+b.dataset.m).he,b,$('f'+b.dataset.m)))}
 else if(k==='dlg'){
  const ls=D.d.map((_,i)=>line(V.l,i)),mark=i=>each('.bub',(b,)=>b.classList.toggle('now',+b.dataset.b===i));
  app.innerHTML=top+`<h3>${t('dlg')}<i>${tl(D.t)}</i></h3><div class="voice">${fr('idle')}<p>${t('dlgT')}</p>${play('id="all"',1)}</div><div class="scene">${pins(V.l)}</div>${ls.map((x,i)=>{const r=x.who==='r',n=t(r?'rachel':'you');
   return `<div class="line ${r?'':'alina'}">${ART.face(x.who,feel(x.he))}<div class="bub" data-b="${i}"><span class="who">${n}</span><span class="he">${x.he}</span><span class="tr">${x.tr}</span><br><button class="ru" data-od="${i}">${x.m}</button></div>${play(`data-d="${i}"`)}</div>`}).join('')}`;
  each('[data-od]',b=>b.onclick=()=>own(ls[+b.dataset.od],b));
  $('all').onclick=e=>say(ls,e.currentTarget,mark);pinOn();each('[data-d]',b=>b.onclick=()=>{const i=+b.dataset.d;say([ls[i]],b,j=>mark(j<0?-1:i))})}
 else if(k==='speak'){
  app.innerHTML=top+`<h3>${t('speak')}</h3>${tip('speakT')}${D.s.map(i=>{const x=line(V.l,i);return `<div class="q" style="margin-bottom:12px"><div class="he">${x.he}</div><p style="margin:4px 0"><b class="trc">${x.tr}</b><br>${x.m}</p><div class="row">${play(`data-p="${i}"`)}${micB(`data-s="${i}"`)}<button class="ghost" data-k="${i}">${t('did')}</button></div><p class="fb" id="f${i}"></p></div>`}).join('')}`;
  each('[data-p]',b=>b.onclick=()=>say([line(V.l,+b.dataset.p)],b));each('[data-s]',b=>b.onclick=()=>listen(line(V.l,+b.dataset.s).he,b,$('f'+b.dataset.s)));
  each('[data-k]',b=>b.onclick=()=>{b.disabled=true;const f=$('f'+b.dataset.k);f.className='fb ok';f.textContent=t('bravo');gain(3)})}
 else if(k==='end'){
  const x=line(V.l,D.s[1]);app.innerHTML=top+`<div class="end"><div class="duo">${fr('star','still')}</div><b class="num">${S.xp}</b><h3>${t('pts')}<i>${t('done')}</i></h3>${week()}<div class="q"><p>${t('doneT')}</p><div class="he">${x.he}</div><p><b class="trc">${x.tr}</b><br>${x.m}</p></div></div>`;$('next').textContent=t('list')}
 else quiz(top)}

function test(){
 $('back').style.visibility='hidden';
 if(V.i<V.qs.length){quiz(bar(V.i/V.qs.length*100,`${t('test')} · ${V.i+1}/${V.qs.length}`)+(V.i?'':tip('testT')));return}
 const p=Math.round(V.right/V.qs.length*100),ok=p>=80;
 app.innerHTML=bar(100,t('test'))+`<div class="end"><div class="duo"><img src="m/${ok?'star':'think'}.webp" alt="">${fr(ok?'star':'look','still')}</div><b class="num"><bdi>${p}%</bdi></b><h3>${t('res')}</h3><p><bdi dir="ltr">${V.right} / ${V.qs.length}</bdi></p><p>${t(ok?'pass':'fail')}</p></div>`;$('next').textContent=t('list')}

function showXp(){$('xp').innerHTML=ART.icon(2)+S.xp;$('xp').setAttribute('aria-label',S.xp+' '+t('pts'))}
function gain(n){S.xp+=n;showXp();save()}
function unit(){S.days[day()]=(S.days[day()]||0)+1;save()}
function enter(){const k=STEPS[V.step];V.i=0;V.ans=null;V.hint=false;V.qs=['hear','hearS','reply'].includes(k)?build(k,V.l):[];
 if(k==='end'){if(!S.done.includes(V.l))S.done.push(V.l);unit()}}
$('next').onclick=()=>{hush();
 if(V.view==='test'){if(V.i>=V.qs.length)return go('home');V.i++;V.ans=null;if(V.i===V.qs.length){S.tests.push({d:day(),p:Math.round(V.right/V.qs.length*100)});unit()}}
 else if(STEPS[V.step]==='end')return go('home');
 else if(V.qs.length&&V.i<V.qs.length-1){V.i++;V.ans=null;V.hint=false}
 else{V.step++;enter()}
 render();scrollTo(0,0);};
$('back').onclick=()=>{hush();V.step--;enter();render();scrollTo(0,0)};
$('speed').onclick=()=>{S.slow=!S.slow;save();head()};
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{hush();S.lang=b.dataset.lang;save();render()});

function head(){
 document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='he'?'rtl':'ltr';
 $('name').textContent=t('app');showXp();$('speed').textContent=t(S.slow?'slow':'norm');$('speed').setAttribute('aria-pressed',S.slow);
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===S.lang))}
function render(){
 head();if(S.track===null&&V.view!=='setup')V.view='welcome';const inside=V.view==='lesson'||V.view==='test';
 document.body.className=inside?'in':'tabs';nav();foot.hidden=!inside;$('back').textContent=t('back');$('next').textContent=t('next');$('next').disabled=false;
 if(inside)$('heroBox').innerHTML='';({welcome,setup,home,lessons,journal,me,lesson,test}[V.view]||home)();document.body.classList.toggle('glow',['welcome','setup','home','me'].includes(V.view)||!!document.querySelector('.end'));document.body.classList.toggle('first',V.view==='welcome');if($('close'))$('close').onclick=()=>go('home')}

const hot=window.claude?.hot;hot?.snapshot?.(()=>V);
const boot=d=>{if(d?.view)V=d;render()};hot?.ready?hot.ready(boot):boot(hot?.data);
// outside Claude (the plain web version) the browser's own speech recognition stands in for dictation
function webDict(){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return null;let P,F,St,r=null;
 return{onPartial:f=>{P=f},onFinal:f=>{F=f},onState:f=>{St=f},stop:async()=>r?.stop(),
  start:()=>new Promise((res,rej)=>{let up=false,sent='';const x=r=new R();x.lang='he-IL';x.interimResults=true;x.continuous=false;
   x.onstart=()=>{up=true;St({state:'listening'});res()};x.onresult=e=>{sent=[...e.results].map(y=>y[0].transcript).join(' ');P({text:sent})};
   x.onerror=e=>{if(!up||/not-allowed|service|language/.test(e.error))rej(e)};x.onend=()=>{r=null;if(!up)return rej();if(sent)F({text:sent});St({state:'idle'})};
   try{x.start()}catch(e){rej(e)}})}}
(async()=>{if(!window.claude?.use){dict=webDict();if(dict)wire();return}try{tts=await claude.use('tts')}catch(e){}try{dict=await claude.use('dictation');if(dict)wire()}catch(e){dict=null}})();
}
