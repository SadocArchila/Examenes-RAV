import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,signOut} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {getFirestore,doc,setDoc,onSnapshot,collection,query,where} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import {firebaseConfig,ADMIN_UID} from './firebase-config.js';
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);
const names=['melodyquiz-students','melodyquiz-tests','melodyquiz-diplomas'];let unsub=[],current=null,cache={},mine=[];
const notify=(k,a)=>window.ravCloudUpdate?.(k,a);
const clear=()=>{unsub.forEach(f=>f());unsub=[];cache={};mine=[]};
function combine(){const all=[...(cache['melodyquiz-submissions']||[]),...mine];const ids=new Set();notify('melodyquiz-submissions',all.filter(x=>{const id=String(x.id||JSON.stringify(x));if(ids.has(id))return false;ids.add(id);return true}));}
window.ravCloud={login:(email,password)=>signInWithEmailAndPassword(auth,email.trim(),password),logout:()=>signOut(auth),save:(key,data)=>{
 if(!current)throw Error('Inicia sesión primero');
 let path;
 if(key==='melodyquiz-submissions' && current.uid!==ADMIN_UID){path=doc(db,'ravStudentSubmissions',current.uid);const own=data.filter(x=>x.studentId===window.ravStudentId||x.studentId===current.uid||x.student===current.email);setDoc(path,{items:own}).catch(e=>alert('No se pudo guardar la entrega: '+e.code));return}
 if(current.uid!==ADMIN_UID){alert('No tienes permisos para modificar estos datos.');return}
 path=doc(db,'ravShared',key);setDoc(path,{items:data}).catch(e=>alert('No se pudo sincronizar: '+e.code));
}};
onAuthStateChanged(auth,u=>{clear();current=u;if(!u){window.rav21CloudReady?.(null);window.ravCloudReady?.(null,false);return}
 const isAdmin=u.uid===ADMIN_UID;
 for(const key of [...names,...(isAdmin?['melodyquiz-submissions']:[])]){
  unsub.push(onSnapshot(doc(db,'ravShared',key),snap=>{cache[key]=snap.exists()?snap.data().items||[]:[];if(key==='melodyquiz-submissions')combine();else notify(key,cache[key]);},e=>console.error('Firebase sync',key,e)));
 }
 const q=isAdmin?collection(db,'ravStudentSubmissions'):query(collection(db,'ravStudentSubmissions'),where('__name__','==',u.uid));
 unsub.push(onSnapshot(q,snap=>{mine=snap.docs.flatMap(d=>d.data().items||[]);combine()},e=>console.error('Firebase submissions',e)));
 window.ravCloudReady?.(u,isAdmin);
 const personal=doc(db,'ravPractice',u.uid);const schedule=doc(db,'ravAgenda',u.uid);
 const sync={onProgress:fn=>unsub.push(onSnapshot(personal,d=>fn(d.exists()?d.data():{correct:0}),console.error)),onAgenda:fn=>unsub.push(onSnapshot(schedule,d=>fn(d.exists()?d.data().items:[]),console.error)),saveProgress:d=>setDoc(personal,{correct:Math.max(0,Math.min(999999,Number(d.correct)||0))}).catch(console.error),saveAgenda:items=>setDoc(schedule,{items:items.slice(-50)}).catch(console.error)};
 window.rav21CloudReady?.(sync);
});
