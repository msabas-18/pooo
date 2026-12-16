import type { Ejercicio, Grupo } from '../types';
import { ejemplo, grupos, porGrupo, validar } from './catalogo';
const base = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
export const demo = import.meta.env.VITE_DEMO !== 'false';
const clave = 'muscuguia-demo';
let token = '';
function leer(): Ejercicio[] { const raw=localStorage.getItem(clave); return raw ? JSON.parse(raw) : [ejemplo]; }
function guardar(items: Ejercicio[]) { localStorage.setItem(clave,JSON.stringify(items)); }
async function req<T>(ruta:string, opciones:RequestInit={}):Promise<T> {
 const r=await fetch(base+ruta,{...opciones,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`} : {}),...opciones.headers}});
 if (!r.ok) throw new Error(`No se completó la solicitud (${r.status}).`);
 return r.status===204 ? undefined as T : await r.json() as T;
}
export const api={
 grupos:async():Promise<Grupo[]>=>demo?grupos:req('/grupos'),
 ejercicios:async(id:number):Promise<Ejercicio[]>=>demo?porGrupo(leer(),id):req(`/grupos/${id}/ejercicios`),
 todos:async():Promise<Ejercicio[]>=>demo?leer():req('/admin/ejercicios'),
 entrar:async(usuario:string,contrasena:string)=>{if(demo)return; const r=await req<{token:string}>('/admin/login',{method:'POST',body:JSON.stringify({usuario,contrasena})});token=r.token;},
 salir:()=>{token='';},
 guardar:async(e:Ejercicio)=>{const error=validar(e);if(error)throw new Error(error);if(demo){const lista=leer();guardar(e.id?lista.map(x=>x.id===e.id?e:x):[...lista,{...e,id:Date.now()}]);return;}await req(e.id?`/admin/ejercicios/${e.id}`:'/admin/ejercicios',{method:e.id?'PUT':'POST',body:JSON.stringify(e)});},
 eliminar:async(id:number)=>{if(demo){guardar(leer().filter(x=>x.id!==id));return;}await req(`/admin/ejercicios/${id}`,{method:'DELETE'});}
};
