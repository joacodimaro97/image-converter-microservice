# Image Converter Microservice

Microservicio profesional para convertir imágenes entre formatos usando **Sharp** y **Express**.

## Instalación

```bash
# descomprimir y entrar al proyecto
cd image-converter-microservice

# instalar dependencias
npm install

# correr en modo desarrollo
npm run dev

# correr en producción
npm start
```

## Endpoints principales

### POST /api/convert?format=webp&width=800&quality=80
- `form-data` field: `image` (file)
- Query params:
  - `format` (required): `png|jpeg|jpg|webp|avif|tiff|heif|pdf`
  - `width` (optional): resize width (px)
  - `quality` (optional): 1-100 (applies to lossy formats)

Ejemplo con curl:

```bash
curl -X POST "http://localhost:3000/api/convert?format=webp&width=800&quality=75" \
  -F "image=@/ruta/imagen.jpg" --output imagen.webp
```

### POST /api/convert/batch
- form-data `images` (multiple)
- genera un ZIP con todas las conversiones

## Configuración
Crea un archivo `.env` con:
```
PORT=3000
MAX_FILE_SIZE=10485760
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX=30
```

## Estructura
- `src/` código fuente
- `src/routes`, `src/controllers`, `src/services`, `src/middlewares`, `src/utils`

## Notas
- Sharp maneja la conversión en memoria (no se escribe en disco por defecto).
- Agregá autenticación/API key si vas a exponer públicamente en producción.
