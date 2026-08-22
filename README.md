# Clubly

Aplicación móvil híbrida para descubrir los clubes y comunidades estudiantiles de
ESPOL, seguirlos, revisar sus próximos eventos y enviar solicitudes de ingreso.

Proyecto 05 de Desarrollo de Aplicaciones Web y Móviles (Guías 18 y 19).

## Objetivo

Llevar el catálogo de clubes estudiantiles al teléfono: que un estudiante pueda
buscar un club por nombre o categoría, ver de qué se trata, seguirlo, enterarse
de sus eventos y postular para entrar, todo desde una sola app instalable.

## Tecnologías

| Herramienta | Versión | Uso |
|---|---|---|
| Ionic Framework | 9 | Componentes de interfaz móvil |
| React | 19 | Librería de interfaz |
| TypeScript | 5.9 | Lenguaje |
| Vite | 8 | Servidor de desarrollo y empaquetado web |
| Capacitor | 8 | Empaquetado nativo para Android |
| Ionic CLI | 7.2 | Línea de comandos del proyecto |

## Correr en desarrollo

```
npm install
ionic serve
```

Queda en `http://localhost:8100`. Conviene revisarla en la vista responsiva del
navegador con un tamaño de teléfono.

## Generar el APK de Android

```
ionic cap add android
ionic cap sync
```

El proyecto nativo queda en `android/`. El comando `sync` hay que repetirlo cada
vez que cambia el código web. La compilación del APK se hace en Ionic Appflow
conectando este repositorio en la rama `main`.

## Datos

La app no consume un backend: los 28 clubes con sus logos y los eventos viven en
`src/data/` y `public/logos/`, y lo que el estudiante sigue o solicita se guarda
en el almacenamiento local del dispositivo. Así el APK funciona sin servidor ni
conexión.

## Cuentas de prueba

`estudiante1` y `estudiante2`, ambas con la contraseña `espol2026`.
