# Armonium - Band Website

Una página web moderna y visualmente atractiva para el grupo musical Armonium, diseñada con HTML5, CSS3 y JavaScript vanilla.

## 🎵 Características

- **Diseño Moderno**: Interfaz elegante con tema oscuro y gradientes atractivos
- **Totalmente Responsive**: Optimizado para dispositivos móviles, tablets y desktop
- **Navegación Suave**: Scroll suave entre secciones
- **Animaciones**: Efectos de entrada y transiciones fluidas
- **Secciones Completas**: Home, About, Music, Shows, Media y Contact
- **Formulario de Contacto**: Funcional con validación
- **Reproductor Embebido**: Integración con Spotify
- **Galería de Media**: Fotos y videos con pestañas
- **Accesibilidad**: Navegación por teclado y lectores de pantalla

## 📁 Estructura del Proyecto

```
Armonium/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript
└── README.md           # Este archivo
```

## 🚀 Cómo Usar

1. **Descarga los archivos** en tu servidor web
2. **Abre `index.html`** en tu navegador
3. **Personaliza el contenido** según tus necesidades
4. (Opcional) **Admin**: Abre `admin.html` para gestionar Shows. Por defecto, contraseña `manager123` (cámbiala en `admin.js`).

## 🎨 Personalización

### Colores y Estilo

Los colores principales están definidos en `styles.css`:

```css
/* Colores principales */
--primary-color: #667eea;
--secondary-color: #764ba2;
--background-dark: #0a0a0a;
--background-light: #1a1a1a;
--text-light: #ffffff;
--text-gray: #cccccc;
```

### Contenido

#### Hero Section
- **Imagen de fondo**: Reemplaza la imagen en `images/hero-image.jpg` con tu imagen de portada
- **Logo**: Personaliza el texto "ARMONIUM" en línea 52
- **Tagline**: Modifica la frase en línea 55

#### Información de Shows
Edita las fechas y lugares en la sección "Featured" y "Shows":

```html
<div class="show-card">
    <div class="show-date">
        <span class="day">15</span>
        <span class="month">DEC</span>
    </div>
    <div class="show-info">
        <h4>Club Underground</h4>
        <p>Barcelona, Spain</p>
        <a href="#" class="btn btn-small">Get Tickets</a>
    </div>
</div>
```

#### Música y Releases
Actualiza la información de tus lanzamientos:

```html
<div class="release-item">
    <div class="release-cover">
        <img src="tu-imagen.jpg" alt="Nombre del EP">
    </div>
    <div class="release-details">
        <h4>Nombre del EP</h4>
        <p>2024</p>
        <div class="release-platforms">
            <a href="spotify-link" class="platform-btn"><i class="fab fa-spotify"></i></a>
            <a href="soundcloud-link" class="platform-btn"><i class="fab fa-soundcloud"></i></a>
        </div>
    </div>
</div>
```

#### Reproductor de Spotify
Reemplaza el iframe en la sección Music con tu álbum:

```html
<iframe src="https://open.spotify.com/embed/album/TU-ALBUM-ID" 
        width="100%" height="352" frameBorder="0" 
        allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture">
</iframe>
```

#### Información de Contacto
Actualiza los emails en la sección Contact:

```html
<div class="contact-item">
    <h4><i class="fas fa-envelope"></i> Bookings</h4>
    <p>tu-email@dominio.com</p>
</div>
```

#### Redes Sociales
Actualiza los enlaces en el footer y sección de contacto:

```html
<a href="tu-instagram" class="social-icon"><i class="fab fa-instagram"></i></a>
<a href="tu-facebook" class="social-icon"><i class="fab fa-facebook"></i></a>
```

### Imágenes

#### Imágenes de Placeholder
Reemplaza todas las URLs de placeholder con tus imágenes reales:

- **Press Photos**: Sección About (ya incluye `images/about-image.jpg`)
- **Release Covers**: Sección Music
- **Gallery Images**: Sección Media
- **Video Thumbnails**: Sección Media

#### Optimización de Imágenes
- Usa formatos WebP o JPEG optimizados
- Tamaños recomendados:
  - Hero video: 1920x1080
  - Release covers: 300x300
  - Gallery images: 400x300
  - Press photos: 400x300

### Videos

#### Hero Image
Reemplaza la imagen de portada con tu imagen de presentación:

```html
<img src="images/tu-imagen.jpg" alt="Armonium Hero Image" class="hero-image">
```

**Nota**: Si prefieres usar un video en lugar de una imagen, puedes cambiar el HTML de vuelta a:

```html
<video autoplay muted loop>
    <source src="tu-video.mp4" type="video/mp4">
</video>
```

#### Videos de la Galería
Agrega tus videos reales en la sección Media:

```html
<div class="video-item">
    <div class="video-thumbnail">
        <img src="thumbnail.jpg" alt="Video Title">
        <div class="play-overlay">
            <i class="fas fa-play"></i>
        </div>
    </div>
    <h4>Video Title</h4>
</div>
```

## 🔧 Funcionalidades JavaScript

### Navegación Móvil
- Menú hamburguesa funcional
- Cierre automático al hacer clic en enlaces

### Animaciones
- Efectos de entrada al hacer scroll
- Animación de escritura en el hero
- Contadores animados en fechas

### Formulario de Contacto
- Validación de campos
- Simulación de envío
- Feedback visual

### Pestañas de Media
- Cambio entre fotos y videos
- Transiciones suaves

## 📱 Responsive Design

El sitio está optimizado para:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🌐 Despliegue

### Opciones de Hosting
1. **GitHub Pages**: Gratuito para proyectos públicos
2. **Netlify**: Despliegue automático desde Git
3. **Vercel**: Optimizado para sitios estáticos
4. **Hosting tradicional**: Subir archivos via FTP

### Configuración Recomendada
- **Dominio personalizado**: `armonium.com`
- **SSL**: Certificado HTTPS
- **CDN**: Para mejor rendimiento global

## 🎯 SEO y Performance

### Meta Tags
Agrega estos meta tags en el `<head>`:

```html
<meta name="description" content="Armonium - Electronic music that transcends the ordinary. Listen to our latest releases and check upcoming shows.">
<meta name="keywords" content="electronic music, techno, progressive house, Armonium, DJ, producer">
<meta property="og:title" content="Armonium - Time to Transcend">
<meta property="og:description" content="Elevating minds through rhythm">
<meta property="og:image" content="tu-logo.jpg">
```

### Analytics
Agrega Google Analytics o similar:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔒 Seguridad

### Formulario de Contacto
Para producción, implementa:
- **Backend**: PHP, Node.js, o similar
- **Validación del servidor**: Sanitización de datos
- **CAPTCHA**: Protección contra spam
- **Rate limiting**: Límite de envíos

### HTTPS
- Configura SSL en tu servidor
- Redirige HTTP a HTTPS

## 📞 Soporte

Para personalizaciones adicionales o soporte técnico:
- Revisa los comentarios en el código
- Consulta la documentación de las librerías usadas
- Considera contratar un desarrollador para modificaciones complejas

## 📄 Licencia

Este proyecto es de uso libre. Puedes modificarlo y usarlo para tu proyecto personal o comercial.

---

**¡Disfruta creando tu presencia online con Armonium! 🎵**
