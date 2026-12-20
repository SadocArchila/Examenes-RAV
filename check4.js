
(function(){
 const modal=document.getElementById('ravInstallDialog'),help=document.getElementById('ravInstallHelp'),yes=document.getElementById('ravInstallAccept');
 const installed=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ios=/iPad|iPhone|iPod/i.test(navigator.userAgent);
 window.ravAskStudentInstall=()=>{
  if(installed()||sessionStorage.getItem('rav-install-later')==='yes')return;
  if(ios){help.textContent='En Safari, pulsa Compartir y después «Añadir a pantalla de inicio».';yes.textContent='Entendido'}
  else if(!window.ravInstallPrompt){help.textContent='Si tu navegador permite instalar aplicaciones, usa su menú y selecciona «Instalar aplicación» o «Añadir a pantalla de inicio».';yes.textContent='Entendido'}
  else{help.textContent='Pulsa «Instalar aplicación» para continuar.';yes.textContent='Instalar aplicación'}
  modal.hidden=false;
 };
 const close=()=>{modal.hidden=true;sessionStorage.setItem('rav-install-later','yes')};
 document.getElementById('ravInstallLater').addEventListener('click',close);
 yes.addEventListener('click',async()=>{const event=window.ravInstallPrompt;if(event){window.ravInstallPrompt=null;try{await event.prompt()}catch(e){console.warn(e)}}close()});
 window.addEventListener('appinstalled',()=>{modal.hidden=true});
})();
