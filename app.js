const $=s=>document.querySelector(s), key='thai-recall-v1';let data=[],queue=[],idx=0,mode='all',revealed=false,state={words:{}},audio=new Audio();
try{const s=JSON.parse(localStorage.getItem(key));if(s&&s.words)state=s}catch{};
function notice(t){$('#notice').textContent=t}function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{notice('Storage unavailable. Export your progress to keep it.')}}
const rec=c=>state.words[c.id]||{};const isDue=c=>!rec(c).due||rec(c).due<=Date.now();
// Keep the original IDs so the workbook list shares each card's review history.
const workbookIds=new Set([
  'w261','w081','w389','w390','w391','w392','w393','w017','w178','w394','w395','w396',
  'w136','w397','w050','w304','w398','w399','w080','w274','w275','w026','w013','w400',
  'w029','w401','w402','w036','w403','w404','w405','w406','w044','w407','w408','w409',
  'w410','w059','w411','w063','w412','w040','w413','w414','w297','w228','w282','w283',
  'w048','w014','w043','w295','w415','w416','w221','w286','w285','w111','w417','w418',
  'w022','w021','w023','w031','w018','w419','w020','w019','w032','w420','w421','w422',
  'w071','w068','w272','w082','w354','w016','w423','w424','w015','w425','w426','w427',
  'w428','w429','w311','w378','w430','w431','w341','w357','w310','w345','w300','w432',
  'w259','w352','w305','w433','w303','w302','w195','w211','w270','w269','w434','w435',
  'w092','w093','w094','w332','w091','w436','w061','w291','w337','w437','w319','w108',
  'w438','w439','w440','w189','w441','w442','w360','w186','w388'
]);
function saveWorkbookOnce(){
  if(state.savedList20261213===true)return;
  for(const id of workbookIds)state.words[id]={...state.words[id],star:true};
  state.savedList20261213=true;
  save();
}
function inDeck(c){
  if(mode==='star')return rec(c).star;
  if(mode==='due')return isDue(c);
  if(mode==='new')return c.source==='Vocabulary list · 13 Dec 2026';
  return !(workbookIds.has(c.id)&&rec(c).star);
}
function stats(){let n=data.filter(c=>(rec(c).streak||0)>0).length;$('#learned').textContent=n;$('#progress').value=n;$('#progress').max=data.length;$('#stats').textContent=`${n} of ${data.length} words · ${data.filter(isDue).length} ready to practice`;$('#due').textContent=data.filter(isDue).length;$('#stars').textContent=data.filter(c=>rec(c).star).length}
function rebuild(){queue=data.filter(inDeck);idx=0;render()}
function render(){audio.pause();revealed=false;$('#back').hidden=true;$('#rating').hidden=true;const c=queue[idx];$('#empty').hidden=!!c;$('#front').hidden=!c;$('#star').disabled=!c;$('#prev').disabled=!c;$('#next').disabled=!c;$('#hint').hidden=!c;$('#position').textContent=c?`PRACTICE · ${idx+1} / ${queue.length}`:'SESSION COMPLETE';$('#page').textContent=c?(c.source||`Source · page ${c.page}`):'';if(c){$('#front').textContent=c.meaning;$('#star').textContent=rec(c).star?'★ Saved':'☆ Save word';$('#star').setAttribute('aria-pressed',!!rec(c).star)}stats()}
function reveal(){if(!queue[idx]||revealed)return;revealed=true;const c=queue[idx];$('#front').hidden=true;$('#back').hidden=false;$('#rating').hidden=false;$('#hint').hidden=true;$('#pron').textContent=c.pronunciation;$('#meaning').textContent=c.meaning;$('.example').hidden=!c.example;$('#example').textContent=c.example;$('#examplePron').textContent=c.examplePronunciation;renderExtraExamples(c);$('#goodtime').textContent=`${Math.min(180,3*2**(rec(c).streak||0))} days`}
$('#front').onclick=reveal;$('#next').onclick=()=>{idx=(idx+1)%queue.length;render()};$('#prev').onclick=()=>{idx=(idx-1+queue.length)%queue.length;render()};$('#star').onclick=()=>{const c=queue[idx];state.words[c.id]={...rec(c),star:!rec(c).star};save();if(!inDeck(c)){queue.splice(idx,1);if(idx>=queue.length)idx=0;render()}else {$('#star').textContent=rec(c).star?'★ Saved':'☆ Save word';$('#star').setAttribute('aria-pressed',!!rec(c).star);stats()}};
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('selected',x===b));rebuild()});
$('#shuffle').onclick=()=>{for(let i=queue.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}idx=0;render()};
document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{if(!revealed)return;const c=queue[idx],r=rec(c),grade=b.dataset.rate,days=grade==='good'?Math.min(180,3*2**(r.streak||0)):1;state.words[c.id]={...r,streak:grade==='good'?(r.streak||0)+1:0,due:Date.now()+(grade==='again'?600000:days*86400000),reviews:(r.reviews||0)+1};save();if(mode==='due'){queue.splice(idx,1);if(idx>=queue.length)idx=0}else idx=(idx+1)%queue.length;render()});
$('#sound').onclick=async()=>{audio.pause();audio.src=`audio/${queue[idx].id}.mp3`;try{await audio.play();notice('')}catch{notice('Audio could not play. Check your connection and tap Listen again.')}};
$('#export').onclick=()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.href=u;a.download='thai-recall-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('#import').onchange=async e=>{try{const s=JSON.parse(await e.target.files[0].text());if(!s.words||typeof s.words!=='object')throw Error();const words={};for(const c of data){const r=s.words[c.id];if(r&&typeof r==='object')words[c.id]={star:r.star===true,streak:Number.isFinite(r.streak)?Math.max(0,Math.min(20,r.streak)):0,due:Number.isFinite(r.due)?r.due:0,reviews:Number.isFinite(r.reviews)?Math.max(0,r.reviews):0}}state={words,savedList20261213:s.savedList20261213===true};if(state.savedList20261213)save();else saveWorkbookOnce();rebuild();notice('Progress imported.')}catch{notice('Please select a valid progress export.')}};
document.addEventListener('keydown',e=>{if(/INPUT|BUTTON|SELECT/.test(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();reveal()}if(e.key==='ArrowRight'&&queue.length)$('#next').click();if(e.key==='ArrowLeft'&&queue.length)$('#prev').click()});
fetch('data.json?v=20261213-list', {cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{data=d;saveWorkbookOnce();rebuild()}).catch(()=>notice('Could not load the vocabulary. Reload the page to retry.'));

function renderExtraExamples(card){
 const container=$('#extraExamples');container.replaceChildren();
 for(const example of card.additionalExamples||[]){
  const pair=document.createElement('div');pair.className='extra-example';
  const english=document.createElement('p');english.textContent=example.english;
  const pronunciation=document.createElement('p');pronunciation.className='example-pron';pronunciation.textContent=example.pronunciation;
  pair.append(english,pronunciation);container.append(pair);
 }
}
