const $=id=>document.getElementById(id);
let entries=JSON.parse(localStorage.getItem('myDiaryDemo')||'[]');
$('theme').onclick=()=>document.body.classList.toggle('dark');
$('demo').onclick=()=>{$('auth').hidden=true;$('diary').hidden=false;render()};
$('save').onclick=()=>{const title=$('title').value.trim(),body=$('body').value.trim();if(!title||!body){alert('Add a title and your thoughts first.');return}entries.unshift({id:Date.now(),title,body,mood:$('mood').value,date:new Date().toLocaleString()});localStorage.setItem('myDiaryDemo',JSON.stringify(entries));$('title').value='';$('body').value='';render()};
$('search').oninput=render;
function render(){const q=$('search').value.toLowerCase();$('entries').innerHTML='';entries.filter(e=>(e.title+' '+e.body).toLowerCase().includes(q)).forEach(e=>{const a=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p'),small=document.createElement('small'),del=document.createElement('button');h.textContent=e.title;p.textContent=e.body;small.textContent=e.date+' · '+e.mood;del.textContent='Delete';del.onclick=()=>{entries=entries.filter(x=>x.id!==e.id);localStorage.setItem('myDiaryDemo',JSON.stringify(entries));render()};a.append(h,small,p,del);$('entries').append(a)})}
