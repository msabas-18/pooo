import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Catalogo} from './pages/Catalogo';
import {Admin} from './pages/Admin';
import {demo} from './services/api';
import './styles.css';
function App(){const [admin,setAdmin]=useState(false);return <><header><div className="contenedor barra"><strong>MuscuGuía Web</strong><nav><button onClick={()=>setAdmin(false)} aria-current={!admin?'page':undefined}>Catálogo</button><button onClick={()=>setAdmin(true)} aria-current={admin?'page':undefined}>Administración</button></nav></div></header><main className="contenedor">{demo&&<p className="demo">Modo demostración · Datos ficticios locales</p>}{admin?<Admin/>:<Catalogo/>}</main><footer className="contenedor">Proyecto académico · Universidad Nacional de Colombia</footer></>;}
createRoot(document.getElementById('root')!).render(<App/>);
