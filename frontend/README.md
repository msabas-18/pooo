# MuscuGuía Web — Frontend

Proyecto académico de Programación Orientada a Objetos, Universidad Nacional de Colombia, sede Medellín.
Responsable del frontend: Maickel Sabas Giraldo.

## Objetivo y alcance

La aplicación web facilita la consulta anónima de fichas educativas organizadas por grupo muscular (F1), sus guías (F2) y sus alertas (F3). El gestor dispone de una interfaz de administración (OPS). Los filtros avanzados, favoritos, planes personalizados y seguimiento mediante cámara quedan fuera del MVP.

Este módulo usa React, TypeScript y CSS. Incluye un selector de zonas mediante botones, no un mapa anatómico ilustrado. En modo de demostración, la única ficha inicial contiene texto ficticio, no instrucciones reales. El panel permite probar el CRUD local sin autenticación real. No utilizarlo para publicar contenido no revisado.

## Ejecutar en Windows

1. Instalar Node.js (recomendado 22 LTS o superior) y Visual Studio Code.
2. Abrir esta carpeta frontend en VS Code.
3. En Terminal > Nueva terminal:
   ```powershell
   npm install
   npm run dev
   ```
4. Abrir la dirección localhost que muestra Vite.

No es necesario ejecutar create-vite si se usa esta carpeta: ya contiene el proyecto.

Pruebas: `npm test`. Compilación: `npm run build`.

## Estructura

- src/main.tsx: entrada, navegación y cambio de pantalla.
- src/pages/Catalogo.tsx: consulta pública, selección de grupo y fichas.
- src/pages/Admin.tsx: formulario de acceso, listado, creación, edición y eliminación de fichas.
- src/components/Ficha.tsx: componente reutilizable para mostrar la ficha.
- src/types.ts: contratos de datos TypeScript.
- src/services/api.ts: servicio que encapsula solicitudes HTTP y el modo de demostración.
- src/services/catalogo.ts: funciones de validación, selección y ordenamiento.
- src/services/catalogo.test.ts: pruebas unitarias de la lógica del catálogo.
- src/styles.css: apariencia básica y adaptable a pantallas pequeñas.

## Integración propuesta con Spring Boot

Por defecto se usa modo local con localStorage. La sesión de demostración no protege datos reales. Para conectarse al servidor, copiar .env.example a .env, establecer VITE_DEMO=false, confirmar URL y reiniciar Vite. El backend debe habilitar CORS para el origen del frontend en desarrollo, validar datos, autenticar y autorizar cada operación administrativa. El estado de sesión en React no sustituye la seguridad del servidor. No colocar secretos en variables VITE_.

Contrato inicial para confirmar con Juan y Santiago:

| Método | Ruta relativa a /api | Respuesta |
|---|---|---|
| GET | /grupos | Grupo[] |
| GET | /grupos/{id}/ejercicios | Ejercicio[] (fichas completas) |
| POST | /admin/login | {token: string}; recibe {usuario, contrasena} |
| GET | /admin/ejercicios | Ejercicio[] |
| POST | /admin/ejercicios | 2xx; recibe Ejercicio (id 0 para una nueva ficha) |
| PUT | /admin/ejercicios/{id} | 2xx; recibe Ejercicio |
| DELETE | /admin/ejercicios/{id} | 204 |

Para POST y PUT se espera JSON o respuesta 204. Las operaciones administrativas incluyen Authorization: Bearer <token>. El token se mantiene en memoria. Adaptar rutas y DTO de acuerdo con la API real. Las URL de recursos multimedia solo presentan un enlace: la carga y administración de archivos en servidor quedan por integrar.

## Pruebas y TDD

Se incluyen cinco pruebas unitarias de catálogo. Estas comprueban selección por grupo, orden de pasos, rechazo de nombres vacíos, fuente obligatoria y aceptación de una ficha completa. No son pruebas de interfaz ni de extremo a extremo. Para evidenciar TDD auténtico, añadir una prueba nueva que falle, ejecutar npm test (rojo), implementar el mínimo código que la haga pasar (verde), refactorizar y volver a ejecutar. Registrar el proceso en commits. No afirmar que todas las pruebas existentes fueron escritas siguiendo TDD si no hay evidencia.

## Sustentación (guion)

Mi responsabilidad consistió en implementar la interfaz web de MuscuGuía mediante React y TypeScript. Dividimos la presentación en componentes reutilizables, páginas y servicios. El catálogo consulta los grupos musculares y presenta las fichas correspondientes, mientras que el panel administrativo proporciona formularios para gestionar los registros. El servicio de API separa la interfaz de los detalles de comunicación con el backend; por eso podemos probar la presentación con datos ficticios e integrar posteriormente Spring Boot. TypeScript define los contratos de datos y las pruebas unitarias verifican las reglas del catálogo.

La aplicación no realiza diagnósticos ni genera planes personalizados. La lógica de dominio orientada a objetos, los patrones exigidos, la autorización del servidor y el almacenamiento definitivo son responsabilidades del backend del equipo. El modelo C4 debe actualizarse para representar únicamente los componentes y tecnologías realmente implementados.

## Entrega en GitHub

Crear una rama frontend en el repositorio compartido. Copiar esta carpeta frontend completa (excepto node_modules, dist y .env). Desde la raíz del repositorio ejecutar:

```powershell
git switch -c frontend
git add frontend
git commit -m "Implementa frontend de MuscuGuia"
git push -u origin frontend
```

Si ya existe la rama, usar git switch frontend. Abrir un pull request hacia main cuando las pruebas pasen y el equipo haya revisado el código.
