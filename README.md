# Consultorio Dra. Vanesa Gutiérrez — Sitio Web (GitHub + Vercel)

Sitio web odontológico de alta estética construido sobre la plantilla **ALBA** (React + Vite + Tailwind CSS v4 + Framer Motion), personalizado con los datos, el logotipo vectorial SVG, fotografías en 4K, comparador real de Antes y Después y los 8 logos PNG de pagos colombianos de la **Dra. Vanesa Gutiérrez** en **Edificio Alto Prado, Bucaramanga**.

## Publicar en GitHub y Vercel

1. **Subir a GitHub:**
   - Crea un repositorio nuevo en GitHub (puede ser privado o público).
   - Sube todo el contenido de esta carpeta (o usa Git):
     ```bash
     git init
     git add .
     git commit -m "Sitio web Consultorio Dra. Vanesa Gutierrez"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
     git push -u origin main
     ```
2. **Desplegar en Vercel:**
   - Entra a [vercel.com](https://vercel.com) → **Add New Project** → importa tu repositorio.
   - Vercel detecta automáticamente **Vite** (`npm run build`, salida `dist`) y usa `vercel.json`.
   - Haz clic en **Deploy** y en menos de 1 minuto tendrás tu enlace HTTPS en vivo.

## Desarrollo local

```bash
npm install
npm run dev
```

## Personalizar datos y modo demo

Todo está centralizado en [`src/config/clinic.ts`](src/config/clinic.ts):
- `DEMO_MODE`: en `false` todos los botones abren el WhatsApp oficial (`+57 324 492 5383`). Si deseas mostrar una vista previa protegida, cámbialo a `true`.
- `whatsappNumber`, `address`, `hours`, `instagramUrl`, `mapsUrl`, `TREATMENTS`, `TESTIMONIALS`, `FAQ_ITEMS`.
