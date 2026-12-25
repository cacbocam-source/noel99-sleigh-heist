const creditsPanel=document.getElementById('credits');
for(const id of ['about','end-about']){
  document.getElementById(id).addEventListener('click',()=>{
    if(running || intro.active || creditsPanel.open)return;
    document.getElementById('box-mini').src=document.getElementById('cover').src;
    creditsPanel.showModal();
    document.getElementById('liner').scrollTop=0;
  });
}
document.getElementById('credits-close').addEventListener('click',()=>creditsPanel.close());
