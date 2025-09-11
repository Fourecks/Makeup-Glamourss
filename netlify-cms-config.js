// Configuración específica para Netlify CMS
// Este archivo maneja la configuración de Netlify CMS sin conflictos de dependencias

window.CMS_MANUAL_INIT = true;

// Importar Netlify CMS solo cuando sea necesario
const loadNetlifyCMS = async () => {
  try {
    // Cargar Netlify CMS dinámicamente
    const CMS = await import('netlify-cms-app');
    
    // Configurar CMS
    CMS.init({
      config: {
        backend: {
          name: 'git-gateway',
          branch: 'main'
        },
        media_folder: 'public/images',
        public_folder: '/images',
        collections: [
          {
            name: 'site-config',
            label: 'Configuración del Sitio',
            files: [
              {
                file: 'content/site-config.json',
                label: 'Configuración General',
                name: 'siteConfig',
                fields: [
                  { label: 'Nombre del Sitio', name: 'siteName', widget: 'string' },
                  { label: 'Logo (Base64)', name: 'logo', widget: 'text' },
                  { label: 'Número de WhatsApp', name: 'phoneNumber', widget: 'string' },
                  { label: 'URL de Instagram', name: 'instagramUrl', widget: 'string' },
                  { label: 'Velocidad del Slider (ms)', name: 'sliderSpeed', widget: 'number', value: 5000 },
                  { label: 'Mostrar Productos Agotados', name: 'showSoldOut', widget: 'boolean', value: true }
                ]
              }
            ]
          }
        ]
      }
    });
    
    console.log('✅ Netlify CMS cargado correctamente');
  } catch (error) {
    console.error('❌ Error cargando Netlify CMS:', error);
  }
};

// Cargar CMS solo en la página de admin
if (window.location.pathname.startsWith('/admin/')) {
  loadNetlifyCMS();
}
