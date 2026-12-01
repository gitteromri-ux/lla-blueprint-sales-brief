const groups=[
 {label:'Set 1',code:'#108777',items:[['piano','Piano FIXED',18],['fasting','Fasting 14:10',1]]},
 {label:'Set 2',code:'#108778',items:[['julie','Julie Gibson Clark',0],['particles','Particles',11]]}
];
for(const g of groups){
 const area=document.createElement('section');area.className='group';area.innerHTML=`<h3>${g.label} <span> / ${g.code}</span></h3><div class="films"></div>`;
 for(const [key,name,count] of g.items){
  const c=document.createElement('article');c.className='card';c.innerHTML=`<div class="stage"><video controls playsinline preload="none" poster="media/${key}.jpg" aria-label="${name} advertisement"><source src="media/${key}.mp4" type="video/mp4"></video><button class="play" aria-label="Play ${name} with sound">▶ &nbsp; Play with sound</button></div><div class="cap"><h4>${name}</h4><span>${count} ${count===1?'lead':'leads'}</span></div>`;
  const v=c.querySelector('video'),bt=c.querySelector('button');bt.onclick=()=>{v.muted=false;v.volume=1;v.play().catch(()=>{bt.hidden=false;bt.textContent='Play video';});};v.onplay=()=>{bt.hidden=true;document.querySelectorAll('video').forEach(o=>{if(o!==v)o.pause();});};v.onended=()=>{bt.hidden=false;};area.querySelector('.films').append(c);
 }document.querySelector('#gallery').append(area);
}
const box=document.querySelector('#postbody');let list;
document.querySelector('#copyMessage').onclick=async()=>{const el=document.querySelector('#salesMessage'),status=document.querySelector('#copyStatus');try{await navigator.clipboard.writeText(el.innerText);status.textContent=' Copied.';}catch{const r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r);status.textContent=' Message selected for copying.';}};
for(const [i,t] of campaignPost.split('\n').filter(Boolean).entries()){if(t.startsWith('• ')){if(!list){list=document.createElement('ul');box.append(list)}const li=document.createElement('li');li.textContent=t.slice(2);list.append(li);}else{list=null;const el=document.createElement(i<2?'h3':'p');el.textContent=t;box.append(el);}}
