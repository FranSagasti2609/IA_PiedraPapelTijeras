const btn=document.getElementById('loadBtn');
const status=document.getElementById('status');

btn.addEventListener('click',()=>{
 const url=document.getElementById('modelUrl').value.trim();
 if(!url){
   status.textContent='🔴 Debes ingresar una URL.';
   return;
 }
 status.textContent='🟡 URL recibida. En la versión 0.2 cargaremos el modelo.';
 console.log(url);
});