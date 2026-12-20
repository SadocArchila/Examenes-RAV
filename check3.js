
if ('serviceWorker' in navigator && location.protocol !== 'file:') window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.warn));
window.ravInstallPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.ravInstallPrompt=e;const b=document.getElementById('ravInstall');if(b)b.hidden=false});
window.addEventListener('appinstalled',()=>{const b=document.getElementById('ravInstall');if(b)b.hidden=true});
