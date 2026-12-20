'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=__dirname,dir=process.env.DATA_DIR||path.join(root,'data'),file=path.join(dir,'rav.json'),port=Number(process.env.PORT||3000),password=process.env.RAV_ADMIN_PASSWORD;
if(!password||password.length<12){console.error('Define RAV_ADMIN_PASSWORD de al menos 12 caracteres.');process.exit(1)}
fs.mkdirSync(dir,{recursive:true});
const initial={students:[{id:'student-ada',username:'Ada Lopez',code:'512',role:'student'}],tests:[{id:1,title:'Fundamentos de música',allowAll:true,allowedStudents:[],questions:[{type:'multiple',text:'¿Cuántos tiempos dura una negra en 4/4?',options:['1','2','4','Mitad'],answer:0,image:null}]}],submissions:[],diplomas:[]};
let state=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):initial;
const tokens=new Map(),rate=new Map();
function save(){const tmp=file+'.tmp';fs.writeFileSync(tmp,JSON.stringify(state));fs.renameSync(tmp,file)}
function json(res,code,data){res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data))}
function user(req){const t=(req.headers.authorization||'').replace(/^Bearer /,'');const s=tokens.get(t);if(!s||s.expires<Date.now()){tokens.delete(t);return null}return s.user}
function view(u){return{students:u.role==='admin'?state.students:state.students.map(x=>({id:x.id,username:x.username,role:'student'})),tests:u.role==='admin'?state.tests:state.tests.filter(t=>t.allowAll||t.allowedStudents?.includes(u.id)||t.allowedStudents?.includes(u.username)),submissions:u.role==='admin'?state.submissions:state.submissions.filter(x=>x.studentId===u.id),diplomas:u.role==='admin'?state.diplomas:[]}}
function read(req){return new Promise((resolve,reject)=>{let body='',length=0;req.on('data',c=>{length+=c.length;if(length>2_000_000){reject(Error('Solicitud demasiado grande'));req.destroy();return}body+=c});req.on('end',()=>{try{resolve(JSON.parse(body||'{}'))}catch{reject(Error('JSON inválido'))}});req.on('error',reject)})}
const types={'/':'index.html','/index.html':'index.html','/sw.js':'sw.js','/manifest.webmanifest':'manifest.webmanifest','/icon-192.png':'icon-192.png','/icon-512.png':'icon-512.png'};
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png'};
const server=http.createServer(async(req,res)=>{try{const pathname=new URL(req.url,'http://localhost').pathname;
 if(req.method==='POST'&&pathname==='/api/login'){
  const ip=req.socket.remoteAddress||'unknown',r=rate.get(ip)||{count:0,until:0};if(r.until>Date.now())return json(res,429,{error:'Espera antes de volver a intentarlo'});
  const b=await read(req),n=String(b.username||'').trim().toLowerCase(),c=String(b.code||'');let u;
  if(n==='sadoc archila'&&c===password)u={id:'admin',username:'Sadoc Archila',role:'admin'};
  else{const student=state.students.find(x=>x.username.toLowerCase()===n&&x.code===c);if(student)u={id:student.id,username:student.username,role:'student'}}
  if(!u){r.count++;if(r.count>=5){r.until=Date.now()+60000;r.count=0}rate.set(ip,r);return json(res,401,{error:'Nombre o código incorrectos'})}
  rate.delete(ip);const token=crypto.randomBytes(32).toString('hex');tokens.set(token,{user:u,expires:Date.now()+12*3600000});return json(res,200,{token,user:u});
 }
 if(pathname.startsWith('/api/')){const u=user(req);if(!u)return json(res,401,{error:'Inicia sesión para sincronizar'});
  if(req.method==='GET'&&pathname==='/api/state')return json(res,200,view(u));
  if(req.method==='PUT'&&pathname.startsWith('/api/data/')){const key=pathname.slice('/api/data/'.length);if(!['students','tests','submissions','diplomas'].includes(key))return json(res,404,{error:'No encontrado'});
   const b=await read(req);if(!Array.isArray(b.data)||b.data.length>10000)return json(res,400,{error:'Datos inválidos'});
   if(u.role!=='admin'){
    if(key!=='submissions')return json(res,403,{error:'Solo el administrador puede modificar esos datos'});
    const old=new Set(state.submissions.map(x=>x.id));const additions=b.data.filter(x=>!old.has(x.id)&&x.studentId===u.id).slice(0,10);
    for(const x of additions){if(typeof x.id!=='string'||typeof x.examTitle!=='string'||!Array.isArray(x.answers))continue;const clean={id:x.id,examId:x.examId,examTitle:x.examTitle.slice(0,120),studentId:u.id,student:u.username,date:new Date().toISOString(),answers:x.answers.slice(0,100),automaticScore:Number(x.automaticScore)||0,multipleCount:Number(x.multipleCount)||0,musicCount:Number(x.musicCount)||0,grades:{}};state.submissions.push(clean)}
   }else state[key]=b.data;
   save();return json(res,200,{ok:true});
  }
  return json(res,404,{error:'No encontrado'});
 }
 if(req.method!=='GET'||!types[pathname]){res.writeHead(404);return res.end('Not found')}
 const filename=types[pathname];res.writeHead(200,{'Content-Type':mime[path.extname(filename)],'X-Content-Type-Options':'nosniff','Cache-Control':filename==='index.html'?'no-cache':'public, max-age=3600'});fs.createReadStream(path.join(root,filename)).pipe(res);
}catch(e){console.error(e);if(!res.headersSent)json(res,500,{error:'Error del servidor'})}});
server.listen(port,'0.0.0.0',()=>console.log('Exámenes RAV sincronizado: puerto '+port));
