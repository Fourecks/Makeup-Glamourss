# Makeup Glamours - Tienda de Cosméticos con CMS

Una tienda de cosméticos moderna con panel de administración integrado usando Netlify CMS y Git Gateway.

## ✨ Características

- 🛍️ **Tienda de productos** con carrito de compras
- 🎨 **Panel de administración** completo con Netlify CMS
- 📱 **Diseño responsive** optimizado para móviles
- ⚡ **Carga rápida** con Vite y React
- 🔄 **Actualizaciones automáticas** con Git Gateway
- 🎯 **SEO optimizado** con meta tags dinámicos

## 🚀 Instalación y Desarrollo

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone <tu-repositorio>
cd makeup-glamours

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Scripts Disponibles
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run type-check   # Verificación de tipos TypeScript
```

## 📁 Estructura del Proyecto

```
makeup-glamours/
├── public/
│   ├── admin/           # Panel de administración Netlify CMS
│   └── _redirects       # Configuración de rutas Netlify
├── content/             # Contenido editable desde CMS
│   ├── hero-slides/     # Diapositivas del hero
│   ├── products/        # Productos
│   ├── faqs/           # Preguntas frecuentes
│   └── info-features/  # Características de información
├── src/
│   └── contentLoader.ts # Cargador de contenido dinámico
├── components/          # Componentes React
├── hooks/              # Custom hooks
└── types.ts            # Definiciones de tipos TypeScript
```

## 🎛️ Panel de Administración

Accede al panel de administración en `/admin/` para editar:

- **Configuración del sitio**: nombre, logo, teléfono, redes sociales
- **Hero Slider**: títulos, subtítulos, botones, imágenes
- **Productos**: nombre, precio, descripción, categoría, stock, imágenes
- **FAQs**: preguntas y respuestas
- **Características**: íconos, títulos, descripciones
- **Footer**: texto de copyright, enlaces sociales
- **Textos generales**: títulos de secciones, botones

## 🚀 Deploy en Netlify

### Configuración Automática
1. Conecta tu repositorio GitHub a Netlify
2. El archivo `netlify.toml` configurará automáticamente:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Redirects para SPA y admin

### Configuración Manual
1. **Settings** → **Build & deploy** → **Build settings**:
   - Build command: `npm run build`
   - Publish directory: `dist`

2. **Settings** → **Identity** → Habilitar Identity service

3. **Settings** → **Identity** → **Services** → Habilitar Git Gateway

4. **Identity** → Invitar usuarios administradores

## 🔧 Tecnologías Utilizadas

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **CMS**: Netlify CMS con Git Gateway
- **Deploy**: Netlify
- **Gestión de estado**: React hooks + localStorage

## 📚 Documentación Adicional

- `NETLIFY_CMS_SETUP.md` - Guía detallada de configuración del CMS
- `VERIFICACION_FINAL.md` - Estado de la implementación

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.