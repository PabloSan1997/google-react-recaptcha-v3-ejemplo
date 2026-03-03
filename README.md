# Formulario con reCAPTCHA

Proyecto fullstack con formulario que integra Google reCAPTCHA v3 para protección contra bots.

## Estructura

```
├── client/          # Frontend (Vite + React + TypeScript)
└── service/         # Backend (Express.js)
```

## Requisitos

- Node.js 18+
- Clave de sitio y clave secreta de Google reCAPTCHA v3
- Biblioteca: `react-google-recaptcha-v3` (ya incluida en package.json)

## Configuración

### 1. Obtener claves de reCAPTCHA

1. Ir a [Google reCAPTCHA](https://www.google.com/recaptcha/about/)
2. Registrarse y obtener las claves (sitio y secreta)

### 2. Configurar variables de entorno

Crear archivo `service/.env`:

```env
KEY_CAPTCHA=tu_clave_secreta_de_recaptcha
```

### 3. Configurar el cliente

En `client/src/main.tsx`, reemplazar `'the_site_key'` con tu clave de sitio en el `GoogleReCaptchaProvider`:

```tsx
<GoogleReCaptchaProvider
  reCaptchaKey='TU_CLAVE_DE_SITIO'
>
   <App />
</GoogleReCaptchaProvider>
```

## Instalación

```bash
# Instalar dependencias del cliente
cd client && npm install

# Instalar dependencias del servidor
cd ../service && npm install
```

## Ejecución

```bash
# Iniciar servidor (puerto 3000)
cd service && npm start

# Iniciar cliente (puerto 5173)
cd client && npm run dev
```

## API

### POST /api

Envía el token de reCAPTCHA para validación. El token se obtiene automáticamente en el cliente usando el hook `useGoogleReCaptcha`.

**Request:**
```json
{
  "name": "nombre",
  "message": "mensaje",
  "token": "token_de_recaptcha"
}
```

**Response:**
```json
{
  "message": "Datos enviados y con puntacion 0.9"
}
```
