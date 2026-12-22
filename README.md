# Singing Path

Compañera local de práctica para cantar. Interfaz en español. Sin servidor, sin cuentas y sin importar audio comercial.

## Requisitos

- Node.js 20.19+ o 22.12+. Node 20.18 no alcanza: Vite 8, el plugin de React y Vitest 5 lo rechazan. En esta máquina de desarrollo se usa Node 24.
- Navegador de escritorio con micrófono (Chrome o Chromium, o Firefox)

## Cómo correrla

```bash
npm install
npm run dev
```

Abrí la URL local que imprime Vite, en `localhost`.

Otros comandos:

```bash
npm test
npm run test:e2e
npm run build
npm run preview
```

Los datos y las grabaciones quedan en IndexedDB de este navegador. Borrar los datos del navegador borra el progreso.
