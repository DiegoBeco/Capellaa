# Capella — Sitio Web Oficial de Joyería de Plata .925

Proyecto de desarrollo web y maquetación responsiva desarrollado con **HTML5 semántico**, **CSS3**, **Bootstrap 5.3** y **JavaScript**, siguiendo la identidad institucional y arquitectura de cinco páginas de **Capella**.

## Estructura del Proyecto

```text
capella-web/
├── index.html              # 1. Página de Inicio (Hero, destacados, novedades y promociones)
├── catalogo.html           # 2. Catálogo de Productos (Filtros por categoría, rango de precio y ordenamiento)
├── detalle-producto.html   # 3. Detalles del Producto (Galería multiángulo, stock, cantidad y carrito)
├── nosotros.html           # 4. Nosotros (Historia, misión, visión, valores y significado de marca)
├── contacto.html           # 5. Contacto y Atención al Cliente (Formulario validado, WhatsApp, Instagram y FAQ)
├── css/
│   └── styles.css          # Paleta institucional (#0E1A40 Azul Marino, #591E2E Vino) y estilos personalizados
├── js/
│   └── app.js              # Inicialización de Bootstrap Popovers/Tooltips, filtros dinámicos y carrito
├── img/                    # Recursos gráficos y fotografías de joyería de plata .925
└── README.md               # Documentación del repositorio
```

## Funcionalidades Implementadas

- **Componentes Interactivos de Bootstrap 5:**
  - **Popovers (`data-bs-toggle="popover"`):** Fichas rápidas de materiales en tarjetas de producto, certificación de plata .925, guía de cuidados de joyería, código promocional y horarios de atención.
  - **Tooltips (`data-bs-toggle="tooltip"`):** Descripciones emergentes en botones de navegación, carrito, redes sociales y controles de cantidad.
  - **Offcanvas & Modales:** Bolsa de compras interactiva persistente (`localStorage`) y buscador rápido de piezas.
- **Catálogo Dinámico (`catalogo.html`):** Filtrado en tiempo real por categoría (*Anillos, Collares y cadenas, Pulseras, Aretes, Dijes y accesorios*), rango de precio (`$0 – $500 MXN`) y ordenamiento por precio.
- **Vista de Detalle (`detalle-producto.html`):** Carga dinámica según parámetro URL (`?id=...`), cambio de fotografías en galería, control de cantidad y botones funcionales de *Agregar al carrito* y *Comprar ahora*.
- **Contacto y FAQ (`contacto.html`):** Validación de formulario con Bootstrap, enlaces directos a WhatsApp e Instagram, y acordeón nativo con etiquetas `<details>` y `<summary>`.

## Despliegue en GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio en GitHub.
2. Ve a **Settings > Pages**.
3. En **Source**, selecciona la rama `main` y la carpeta `/ (root)` y guarda los cambios.
