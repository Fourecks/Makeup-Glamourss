import { Product, Slide, FaqItem, InfoFeature } from './types';

// Función para cargar contenido JSON
async function loadJsonContent(path: string) {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Failed to load ${path}`);
    return await response.json();
  } catch (error) {
    console.error(`Error loading content from ${path}:`, error);
    return null;
  }
}

// Función para cargar contenido Markdown
async function loadMarkdownContent(paths: string[]) {
  const contents = [];
  for (const path of paths) {
    try {
      const response = await fetch(path);
      if (!response.ok) continue;
      const text = await response.text();
      
      // Parsear front matter manualmente (simplificado)
      const frontMatterMatch = text.match(/^---\n([\s\S]*?)\n---/);
      if (frontMatterMatch) {
        const frontMatter = frontMatterMatch[1];
        const data: any = {};
        
        // Parsear YAML simple
        frontMatter.split('\n').forEach(line => {
          const [key, ...valueParts] = line.split(':');
          if (key && valueParts.length > 0) {
            const value = valueParts.join(':').trim().replace(/^["']|["']$/g, '');
            
            // Manejar arrays
            if (key.trim() === 'images') {
              data[key.trim()] = [];
            } else if (line.trim().startsWith('- ')) {
              const arrayKey = Object.keys(data).find(k => Array.isArray(data[k]) && data[k].length === 0);
              if (arrayKey) {
                data[arrayKey].push(value.replace('- ', '').replace(/^["']|["']$/g, ''));
              }
            } else {
              // Convertir números
              if (!isNaN(Number(value))) {
                data[key.trim()] = Number(value);
              } else {
                data[key.trim()] = value;
              }
            }
          }
        });
        
        contents.push(data);
      }
    } catch (error) {
      console.error(`Error loading ${path}:`, error);
    }
  }
  return contents;
}

// Cargar configuración del sitio
export async function loadSiteConfig() {
  const config = await loadJsonContent('/content/site-config.json');
  return config || {
    siteName: 'Makeup Glamours',
    logo: '',
    phoneNumber: '50375771383',
    instagramUrl: 'https://www.instagram.com/makeup_glamoursv/',
    sliderSpeed: 5000,
    showSoldOut: true
  };
}

// Cargar textos generales
export async function loadGeneralTexts() {
  const texts = await loadJsonContent('/content/general-texts.json');
  return texts || {
    catalogTitle: 'Catálogo',
    faqTitle: 'Preguntas Frecuentes',
    cartButtonText: 'Carrito',
    loginButtonText: 'Iniciar Sesión',
    soldOutMessage: 'Agotado'
  };
}

// Cargar contenido del footer
export async function loadFooterContent() {
  const footer = await loadJsonContent('/content/footer-content.json');
  return footer || {
    copyrightText: 'Todos los Derechos Reservados',
    socialLinks: []
  };
}

// Cargar slides del hero
export async function loadHeroSlides(): Promise<Slide[]> {
  const slidePaths = [
    '/content/hero-slides/slide-1.md',
    '/content/hero-slides/slide-2.md',
    '/content/hero-slides/slide-3.md'
  ];
  
  const slides = await loadMarkdownContent(slidePaths);
  return slides.map((slide, index) => ({
    id: index + 1,
    imageUrl: slide.imageUrl || '',
    title: slide.title || '',
    subtitle: slide.subtitle || '',
    buttonText: slide.buttonText || ''
  })).filter(slide => slide.imageUrl);
}

// Cargar productos
export async function loadProducts(): Promise<Product[]> {
  const productPaths = [
    '/content/products/labial-mate-terciopelo.md',
    '/content/products/base-maquillaje-luminoso.md',
    '/content/products/delineador-liquido.md'
  ];
  
  const products = await loadMarkdownContent(productPaths);
  return products.map((product, index) => ({
    id: index + 1,
    name: product.name || '',
    price: product.price || 0,
    description: product.description || '',
    category: product.category || '',
    images: product.images || [],
    stock: product.stock || 0
  })).filter(product => product.name);
}

// Cargar FAQs
export async function loadFaqs(): Promise<FaqItem[]> {
  const faqPaths = [
    '/content/faqs/libre-crueldad.md',
    '/content/faqs/politica-devoluciones.md',
    '/content/faqs/envios-internacionales.md'
  ];
  
  const faqs = await loadMarkdownContent(faqPaths);
  return faqs.map((faq, index) => ({
    id: index + 1,
    question: faq.question || '',
    answer: faq.answer || ''
  })).filter(faq => faq.question);
}

// Cargar características de información
export async function loadInfoFeatures(): Promise<InfoFeature[]> {
  const featurePaths = [
    '/content/info-features/organico.md',
    '/content/info-features/libre-crueldad.md',
    '/content/info-features/ecologico.md'
  ];
  
  const features = await loadMarkdownContent(featurePaths);
  return features.map(feature => ({
    icon: feature.icon || '',
    title: feature.title || '',
    description: feature.description || ''
  })).filter(feature => feature.title);
}
