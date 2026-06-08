
document.querySelectorAll('.counter').forEach(c=>{
 let t=+c.dataset.target,v=0;
 let i=setInterval(()=>{v+=Math.ceil(t/50); if(v>=t){v=t;clearInterval(i)} c.textContent=v;},30);
});
