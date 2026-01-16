// Datos hardcodeados para el MVP - 3 versiones: mala, decente, perfecta
import type { WebPageData } from "@/lib/types"

// ============================================================================
// WEB MUY MALA - Múltiples problemas críticos
// ============================================================================
export const webMala: WebPageData = {
  url: "/demo",
  title: "Tienda Peor",
  structure: {
    sections: [
      {
        id: "hero",
        name: "Hero Section",
        type: "hero",
        elements: [
          {
            id: "hero-heading",
            type: "heading",
            content: "Bienvenido",
            metrics: {
              clicks: 5,
              impressions: 200,
              ctr: 2.5
            }
          },
          {
            id: "hero-cta",
            type: "button",
            content: "Click aquí",
            metrics: {
              clicks: 2,
              impressions: 200,
              ctr: 1.0
            }
          }
        ],
        metrics: {
          viewTime: 3.2,
          bounceRate: 75,
          scrollDepth: 30,
          clicks: 7
        }
      },
      {
        id: "features",
        name: "Features Section",
        type: "features",
        elements: [
          {
            id: "feature-1",
            type: "heading",
            content: "Características",
            metrics: {
              clicks: 1,
              impressions: 150,
              ctr: 0.67
            }
          }
        ],
        metrics: {
          viewTime: 2.1,
          bounceRate: 80,
          scrollDepth: 20,
          clicks: 1
        }
      }
    ],
    navigation: [
      { label: "Inicio", href: "/", clicks: 50 },
      { label: "Productos", href: "/products", clicks: 12 }
    ],
    forms: [
      {
        id: "contact-form",
        fields: [
          { name: "name", type: "text", required: true, errors: 45 },
          { name: "email", type: "email", required: true, errors: 38 }
        ],
        submissions: 8,
        abandonments: 92,
        completionRate: 8.0
      }
    ]
  },
  metrics: {
    performance: {
      lcp: 8500, // Muy lento
      fid: 450, // Muy lento
      cls: 0.8, // Muy malo
      loadTime: 12000,
      resourceSize: 8500 // KB - muy pesado
    },
    interactions: {
      totalVisits: 200,
      bounceRate: 82.5,
      avgTimeOnPage: 8.5,
      scrollDepth: 25,
      clicks: {
        "hero-cta": 2,
        "nav-products": 12
      }
    },
    seo: {
      hasMetaDescription: false,
      hasMetaKeywords: false,
      headingStructure: {
        h1: 8, // Demasiados H1
        h2: 2,
        h3: 0
      },
      imagesWithoutAlt: 15,
      linksWithoutRel: 8
    },
    accessibility: {
      contrastIssues: 12,
      missingAriaLabels: 25,
      keyboardNavigationIssues: 8,
      screenReaderIssues: 15
    }
  }
}

// ============================================================================
// WEB DECENTE - Algunos problemas, pero funcional
// ============================================================================
export const webDecente: WebPageData = {
  url: "/demo",
  title: "Demo E-commerce Site",
  structure: {
    sections: [
      {
        id: "hero",
        name: "Hero Section",
        type: "hero",
        elements: [
          {
            id: "hero-heading",
            type: "heading",
            content: "Bienvenido a nuestra tienda",
            metrics: {
              clicks: 0,
              impressions: 1500,
              ctr: 0
            }
          },
          {
            id: "hero-cta",
            type: "button",
            content: "Comprar Ahora",
            metrics: {
              clicks: 45,
              impressions: 1500,
              ctr: 3.0
            }
          }
        ],
        metrics: {
          viewTime: 8.5,
          bounceRate: 35,
          scrollDepth: 100,
          clicks: 45
        }
      },
      {
        id: "features",
        name: "Features Section",
        type: "features",
        elements: [
          {
            id: "feature-1",
            type: "heading",
            content: "Características",
            metrics: {
              clicks: 12,
              impressions: 1200,
              ctr: 1.0
            }
          }
        ],
        metrics: {
          viewTime: 12.3,
          bounceRate: 25,
          scrollDepth: 85,
          clicks: 12
        }
      },
      {
        id: "testimonials",
        name: "Testimonials Section",
        type: "testimonials",
        elements: [],
        metrics: {
          viewTime: 5.2,
          bounceRate: 45,
          scrollDepth: 60,
          clicks: 8
        }
      },
      {
        id: "cta",
        name: "Call to Action",
        type: "cta",
        elements: [
          {
            id: "cta-button",
            type: "button",
            content: "Regístrate Gratis",
            metrics: {
              clicks: 23,
              impressions: 800,
              ctr: 2.9
            }
          }
        ],
        metrics: {
          viewTime: 3.1,
          bounceRate: 55,
          scrollDepth: 40,
          clicks: 23
        }
      }
    ],
    navigation: [
      { label: "Inicio", href: "/", clicks: 450 },
      { label: "Productos", href: "/products", clicks: 320 },
      { label: "Acerca de", href: "/about", clicks: 89 },
      { label: "Contacto", href: "/contact", clicks: 156 }
    ],
    forms: [
      {
        id: "contact-form",
        fields: [
          { name: "name", type: "text", required: true, errors: 12 },
          { name: "email", type: "email", required: true, errors: 8 },
          { name: "message", type: "textarea", required: true, errors: 15 }
        ],
        submissions: 45,
        abandonments: 67,
        completionRate: 40.2
      }
    ]
  },
  metrics: {
    performance: {
      lcp: 3200, // Lento (debería ser < 2500ms)
      fid: 180, // Lento (debería ser < 100ms)
      cls: 0.25, // Malo (debería ser < 0.1)
      loadTime: 4500,
      resourceSize: 3200 // KB
    },
    interactions: {
      totalVisits: 1500,
      bounceRate: 38.5,
      avgTimeOnPage: 45.2,
      scrollDepth: 65,
      clicks: {
        "hero-cta": 45,
        "cta-button": 23,
        "nav-products": 320
      }
    },
    seo: {
      hasMetaDescription: false, // Problema
      hasMetaKeywords: false,
      headingStructure: {
        h1: 3, // Demasiados H1 (debería ser 1)
        h2: 8,
        h3: 12
      },
      imagesWithoutAlt: 5, // Problema
      linksWithoutRel: 2
    },
    accessibility: {
      contrastIssues: 3,
      missingAriaLabels: 8,
      keyboardNavigationIssues: 2,
      screenReaderIssues: 4
    }
  }
}

// ============================================================================
// WEB PERFECTA - Excelente en todos los aspectos
// ============================================================================
export const webPerfecta: WebPageData = {
  url: "/dream",
  title: "DreamStore — Premium E-commerce Experience",
  structure: {
    sections: [
      {
        id: "hero",
        name: "Hero Section",
        type: "hero",
        elements: [
          {
            id: "hero-heading",
            type: "heading",
            content: "La tienda que convierte visitantes en clientes",
            metrics: {
              clicks: 3200,
              impressions: 120000,
              ctr: 2.67
            }
          },
          {
            id: "hero-subtitle",
            type: "text",
            content: "Envío en 24h • Garantía total • Soporte humano 24/7",
            metrics: {
              clicks: 1800,
              impressions: 120000,
              ctr: 1.5
            }
          },
          {
            id: "hero-cta",
            type: "button",
            content: "Ver Productos Top",
            metrics: {
              clicks: 9800,
              impressions: 120000,
              ctr: 8.17
            }
          }
        ],
        metrics: {
          viewTime: 16.8,
          bounceRate: 12,
          scrollDepth: 100,
          clicks: 12800
        }
      },
      {
        id: "best-sellers",
        name: "Best Sellers",
        type: "features",
        elements: [
          {
            id: "best-sellers-heading",
            type: "heading",
            content: "Más vendidos (lo que todos aman)",
            metrics: {
              clicks: 5400,
              impressions: 95000,
              ctr: 5.68
            }
          },
          {
            id: "product-grid",
            type: "gallery",
            content: "Grid de productos optimizado con imágenes WebP y lazy-load",
            metrics: {
              clicks: 21200,
              impressions: 95000,
              ctr: 22.32
            }
          },
          {
            id: "best-sellers-cta",
            type: "button",
            content: "Comprar más vendidos",
            metrics: {
              clicks: 8600,
              impressions: 95000,
              ctr: 9.05
            }
          }
        ],
        metrics: {
          viewTime: 28.4,
          bounceRate: 10,
          scrollDepth: 92,
          clicks: 35200
        }
      },
      {
        id: "social-proof",
        name: "Social Proof",
        type: "testimonials",
        elements: [
          {
            id: "rating-summary",
            type: "text",
            content: "4.9/5 (23,418 reseñas verificadas)",
            metrics: {
              clicks: 1200,
              impressions: 80000,
              ctr: 1.5
            }
          },
          {
            id: "testimonials-carousel",
            type: "carousel",
            content: "Carrusel de reseñas con fotos + verificación de compra",
            metrics: {
              clicks: 6400,
              impressions: 80000,
              ctr: 8.0
            }
          }
        ],
        metrics: {
          viewTime: 18.9,
          bounceRate: 14,
          scrollDepth: 78,
          clicks: 7600
        }
      },
      {
        id: "trust",
        name: "Trust & Guarantees",
        type: "features",
        elements: [
          {
            id: "trust-heading",
            type: "heading",
            content: "Compra con confianza",
            metrics: {
              clicks: 2100,
              impressions: 70000,
              ctr: 3.0
            }
          },
          {
            id: "trust-badges",
            type: "list",
            content: "Pagos seguros • Devolución 30 días • Soporte 24/7 • SSL",
            metrics: {
              clicks: 2900,
              impressions: 70000,
              ctr: 4.14
            }
          }
        ],
        metrics: {
          viewTime: 12.6,
          bounceRate: 15,
          scrollDepth: 70,
          clicks: 5000
        }
      },
      {
        id: "cta",
        name: "Call to Action",
        type: "cta",
        elements: [
          {
            id: "cta-heading",
            type: "heading",
            content: "Únete a más de 120,000 clientes felices",
            metrics: {
              clicks: 1800,
              impressions: 60000,
              ctr: 3.0
            }
          },
          {
            id: "cta-button",
            type: "button",
            content: "Crear cuenta y obtener 10% OFF",
            metrics: {
              clicks: 7200,
              impressions: 60000,
              ctr: 12.0
            }
          }
        ],
        metrics: {
          viewTime: 9.4,
          bounceRate: 11,
          scrollDepth: 62,
          clicks: 9000
        }
      }
    ],
    navigation: [
      { label: "Inicio", href: "/", clicks: 62000 },
      { label: "Productos", href: "/products", clicks: 148000 },
      { label: "Ofertas", href: "/deals", clicks: 91000 },
      { label: "Reseñas", href: "/reviews", clicks: 27000 },
      { label: "Soporte", href: "/support", clicks: 12000 }
    ],
    forms: [
      {
        id: "checkout",
        fields: [
          { name: "email", type: "email", required: true, errors: 10 },
          { name: "address", type: "text", required: true, errors: 22 },
          { name: "payment", type: "text", required: true, errors: 18 }
        ],
        submissions: 64200,
        abandonments: 8200,
        completionRate: 88.7
      },
      {
        id: "newsletter",
        fields: [
          { name: "email", type: "email", required: true, errors: 45 }
        ],
        submissions: 38500,
        abandonments: 5200,
        completionRate: 88.1
      }
    ]
  },
  metrics: {
    performance: {
      lcp: 1200, // Excelente (< 2500ms)
      fid: 18, // Excelente (< 100ms)
      cls: 0.02, // Excelente (< 0.1)
      loadTime: 1800,
      resourceSize: 900 // KB (optimizado)
    },
    interactions: {
      totalVisits: 250000,
      bounceRate: 18.2,
      avgTimeOnPage: 182.4,
      scrollDepth: 89,
      clicks: {
        "hero-cta": 9800,
        "best-sellers-cta": 8600,
        "cta-button": 7200,
        "nav-products": 148000,
        "nav-deals": 91000
      }
    },
    seo: {
      hasMetaDescription: true,
      hasMetaKeywords: true,
      headingStructure: {
        h1: 1,
        h2: 10,
        h3: 18
      },
      imagesWithoutAlt: 0,
      linksWithoutRel: 0
    },
    accessibility: {
      contrastIssues: 0,
      missingAriaLabels: 0,
      keyboardNavigationIssues: 0,
      screenReaderIssues: 0
    }
  }
}

// Exportar todas las versiones
export const mockDataVersions = {
  mala: webMala,
  decente: webDecente,
  perfecta: webPerfecta
}
