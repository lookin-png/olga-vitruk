'use strict';
const colorDialog=document.querySelector('.tone-dialog');
const dialogTitle=document.querySelector('#tone-dialog-title');
const dialogImage=document.querySelector('.tone-dialog-image');
const positions=['0% 0%','100% 0%','0% 100%','100% 100%'];
document.querySelectorAll('.tone-image').forEach(button=>button.addEventListener('click',()=>{
 dialogTitle.textContent=button.dataset.title;
 dialogImage.style.backgroundImage=`url("${button.dataset.src}")`;
 dialogImage.style.backgroundPosition=positions[Number(button.dataset.position)];
 dialogImage.setAttribute('aria-label',button.dataset.title);
 colorDialog.showModal();
}));
document.querySelector('.tone-close').addEventListener('click',()=>colorDialog.close());
colorDialog.addEventListener('click',event=>{if(event.target===colorDialog)colorDialog.close()});
