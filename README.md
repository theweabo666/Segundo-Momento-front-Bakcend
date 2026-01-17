# Momento 2 (Front + BackEnd) - Entregable

Este proyecto cumple con:

## Front (DOM)
- HTML con **inputs**, **select**, **botones** y areas de resultado con **id**.
- JavaScript con **getElementById**, **addEventListener**, lectura de `.value`.
- Manipulacion del DOM:
  - Actualiza contenido con `.textContent` / `.innerHTML`.
  - Crea elementos con `document.createElement` y los agrega con `.appendChild`.
- Actualizacion en tiempo real sin recargar (reloj).
- Logica de **maximo 3 intentos** controlada con ciclo `for`.

## BackEnd (Herencia / Polimorfismo / Interfaces)
- **Clase abstracta**: `UsuarioBase`.
- **Herencia**: `AdminUser extends UsuarioBase`, `StudentUser extends UsuarioBase`.
- Uso de **super()** en constructores.
- **Polimorfismo**: se llaman metodos `saludo()` / `getPermisos()` desde referencias `UsuarioBase`.
- **Interfaz + implements**: `AuthProvider` y `InMemoryAuthService implements AuthProvider`.

---

## Requisitos
- Node.js 18+ (recomendado)

## Instalacion
```bash
npm install
```

## Ejecutar en desarrollo
```bash
npm run dev
```
Luego abre:
- http://localhost:3000

Credenciales demo:
- Admin: `admin` / `1234` / rol `admin`
- Usuario: `user` / `abcd` / rol `usuario`

## Construir y ejecutar
```bash
npm run build
npm start
```

---

## Rutas API
- `POST /api/login`  body: `{ "username": "admin", "password": "1234", "role": "admin" }`
- `GET /api/demo-polimorfismo`
