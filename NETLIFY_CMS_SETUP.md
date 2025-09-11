# Configuración de Netlify CMS para Makeup Glamours

## ✅ Archivos Configurados

### 1. Configuración de Netlify CMS
- `public/admin/config.yml` - Configuración principal del CMS
- `public/admin/index.html` - Interfaz de administración
- `public/_redirects` - Configuración de rutas para Netlify

### 2. Estructura de Contenido
- `content/site-config.json` - Configuración general del sitio
- `content/general-texts.json` - Textos generales de la interfaz
- `content/footer-content.json` - Contenido del footer
- `content/hero-slides/` - Diapositivas del hero (archivos .md)
- `content/products/` - Productos (archivos .md)
- `content/faqs/` - Preguntas frecuentes (archivos .md)
- `content/info-features/` - Características de información (archivos .md)

### 3. Código de Integración
- `src/contentLoader.ts` - Funciones para cargar contenido desde archivos
- Actualizado `package.json` con dependencias necesarias
- Actualizado `index.html` con Netlify Identity

## 🚀 Pasos para Activar en Netlify

### 1. Configurar Git Gateway
1. Ve a tu sitio en Netlify Dashboard
2. Ve a **Settings** > **Identity**
3. Habilita **Identity** service
4. En **Registration preferences**, selecciona "Invite only"
5. En **External providers**, puedes habilitar GitHub, Google, etc.
6. Ve a **Settings** > **Identity** > **Services**
7. Habilita **Git Gateway**

### 2. Invitar Usuarios Admin
1. Ve a **Identity** tab en tu sitio
2. Haz clic en **Invite users**
3. Ingresa el email del administrador
4. El usuario recibirá un email para configurar su cuenta

### 3. Configurar Webhooks (Opcional)
Para rebuild automático cuando se edite contenido:
1. Ve a **Settings** > **Build & deploy** > **Build hooks**
2. Crea un nuevo build hook
3. Copia la URL del webhook

### 4. Acceder al CMS
Una vez configurado, los administradores pueden acceder al CMS en:
`https://tu-sitio.netlify.app/admin/`

## 📝 Contenido Editable

El CMS permite editar:

### Configuración General
- Nombre del sitio
- Logo (Base64)
- Número de WhatsApp
- URL de Instagram
- Velocidad del slider
- Mostrar productos agotados

### Hero Slider
- Título de cada diapositiva
- Subtítulo
- Texto del botón
- Imagen de fondo
- Orden de las diapositivas

### Productos
- Nombre
- Precio
- Descripción
- Categoría
- Stock
- Imágenes del producto

### FAQs
- Pregunta
- Respuesta
- Orden de visualización

### Características de Información
- Ícono
- Título
- Descripción
- Orden

### Contenido del Footer
- Texto de copyright
- Enlaces sociales

### Textos Generales
- Títulos de secciones
- Textos de botones
- Mensajes del sistema

## 🔄 Flujo de Trabajo

1. **Admin accede al CMS** → `https://tu-sitio.netlify.app/admin/`
2. **Edita contenido** → Los cambios se guardan como commits en GitHub
3. **Netlify detecta cambios** → Automáticamente reconstruye y despliega el sitio
4. **Sitio actualizado** → Los cambios son visibles en el sitio público

## ⚠️ Próximos Pasos

Para completar la integración, aún necesitas:
1. Modificar `App.tsx` para usar `contentLoader.ts` en lugar de `constants.ts`
2. Instalar las dependencias: `npm install gray-matter js-yaml`
3. Probar la carga de contenido en desarrollo
4. Desplegar en Netlify y configurar Identity + Git Gateway

## 🛠️ Comandos Útiles

```bash
# Instalar dependencias
npm install

# Desarrollo local
npm run dev

# Build para producción
npm run build
```

## 📞 Soporte

Si necesitas ayuda con la configuración, revisa la [documentación oficial de Netlify CMS](https://www.netlifycms.org/docs/)
