const $=s=>document.querySelector(s), key='thai-recall-v1';let data=[],queue=[],idx=0,mode='all',revealed=false,state={words:{}},audio=new Audio();
try{const s=JSON.parse(localStorage.getItem(key));if(s&&s.words)state=s}catch{};
function notice(t){$('#notice').textContent=t}function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{notice('Storage unavailable. Export your progress to keep it.')}}
const rec=c=>state.words[c.id]||{};const isDue=c=>!rec(c).due||rec(c).due<=Date.now();
function stats(){let n=data.filter(c=>(rec(c).streak||0)>0).length;$('#learned').textContent=n;$('#progress').value=n;$('#progress').max=data.length;$('#stats').textContent=`${n} of ${data.length} words · ${data.filter(isDue).length} ready to practice`;$('#due').textContent=data.filter(isDue).length;$('#stars').textContent=data.filter(c=>rec(c).star).length}
function rebuild(){queue=data.filter(c=>mode==='all'||(mode==='new'?c.added==='2026-12-07':mode==='due'?isDue(c):rec(c).star));idx=0;render()}
function render(){audio.pause();revealed=false;$('#back').hidden=true;$('#rating').hidden=true;const c=queue[idx];$('#empty').hidden=!!c;$('#front').hidden=!c;$('#star').disabled=!c;$('#prev').disabled=!c;$('#next').disabled=!c;$('#hint').hidden=!c;$('#position').textContent=c?`PRACTICE · ${idx+1} / ${queue.length}`:'SESSION COMPLETE';$('#page').textContent=c?(c.source||`Source · page ${c.page}`):'';if(c){$('#front').textContent=c.meaning;$('#star').textContent=rec(c).star?'★ Saved':'☆ Save word';$('#star').setAttribute('aria-pressed',!!rec(c).star)}stats()}
function reveal(){if(!queue[idx]||revealed)return;revealed=true;const c=queue[idx];$('#front').hidden=true;$('#back').hidden=false;$('#rating').hidden=false;$('#hint').hidden=true;$('#pron').textContent=c.pronunciation;$('#meaning').textContent=c.meaning;$('.example').hidden=!c.example;$('#example').textContent=c.example;$('#examplePron').textContent=c.examplePronunciation;renderExtraExamples(c);$('#goodtime').textContent=`${Math.min(180,3*2**(rec(c).streak||0))} days`}
$('#front').onclick=reveal;$('#next').onclick=()=>{idx=(idx+1)%queue.length;render()};$('#prev').onclick=()=>{idx=(idx-1+queue.length)%queue.length;render()};$('#star').onclick=()=>{const c=queue[idx];state.words[c.id]={...rec(c),star:!rec(c).star};save();if(mode==='star')rebuild();else {$('#star').textContent=rec(c).star?'★ Saved':'☆ Save word';$('#star').setAttribute('aria-pressed',!!rec(c).star);stats()}};
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('selected',x===b));rebuild()});
$('#shuffle').onclick=()=>{for(let i=queue.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}idx=0;render()};
document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{if(!revealed)return;const c=queue[idx],r=rec(c),grade=b.dataset.rate,days=grade==='good'?Math.min(180,3*2**(r.streak||0)):1;state.words[c.id]={...r,streak:grade==='good'?(r.streak||0)+1:0,due:Date.now()+(grade==='again'?600000:days*86400000),reviews:(r.reviews||0)+1};save();if(mode==='due'){queue.splice(idx,1);if(idx>=queue.length)idx=0}else idx=(idx+1)%queue.length;render()});
$('#sound').onclick=async()=>{audio.pause();audio.src=`audio/${queue[idx].id}.mp3`;try{await audio.play();notice('')}catch{notice('Audio could not play. Check your connection and tap Listen again.')}};
$('#export').onclick=()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.href=u;a.download='thai-recall-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('#import').onchange=async e=>{try{const s=JSON.parse(await e.target.files[0].text());if(!s.words||typeof s.words!=='object')throw Error();const words={};for(const c of data){const r=s.words[c.id];if(r&&typeof r==='object')words[c.id]={star:r.star===true,streak:Number.isFinite(r.streak)?Math.max(0,Math.min(20,r.streak)):0,due:Number.isFinite(r.due)?r.due:0,reviews:Number.isFinite(r.reviews)?Math.max(0,r.reviews):0}}state={words};save();rebuild();notice('Progress imported.')}catch{notice('Please select a valid progress export.')}};
document.addEventListener('keydown',e=>{if(/INPUT|BUTTON|SELECT/.test(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();reveal()}if(e.key==='ArrowRight'&&queue.length)$('#next').click();if(e.key==='ArrowLeft'&&queue.length)$('#prev').click()});
fetch('data.json?v=20261207', {cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{data=d;rebuild()}).catch(()=>notice('Could not load the vocabulary. Reload the page to retry.'));

function renderExtraExamples(card){
 const container=$('#extraExamples');container.replaceChildren();
 for(const example of card.additionalExamples||[]){
  const pair=document.createElement('div');pair.className='extra-example';
  const english=document.createElement('p');english.textContent=example.english;
  const pronunciation=document.createElement('p');pronunciation.className='example-pron';pronunciation.textContent=example.pronunciation;
  pair.append(english,pronunciation);container.append(pair);
 }
}
