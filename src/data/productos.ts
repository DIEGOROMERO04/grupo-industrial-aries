export interface ProductoItem {
  id: string;
  nombre: string;
  codigo: string;
  categoria: 'Categoría Uno' | 'Categoría Dos' | 'Categoría Tres';
  especificacion: string;
  descripcion: string;
  aplicaciones: string[];
  imagen: string;
  pdfUrl: string;
}

export const productos: ProductoItem[] = [
  {
    id: 'producto-uno',
    nombre: 'Producto Industrial Uno',
    codigo: 'REF-001',
    categoria: 'Categoría Uno',
    especificacion: 'Grado Industrial • Presentación Estándar',
    descripcion: 'Insumo industrial de alta pureza con suministro confiable, calidad garantizada y empaque de alta resistencia para procesos productivos.',
    aplicaciones: ['Manufactura', 'Tratamiento de aguas', 'Procesos químicos'],
    imagen: '/imagenes/costales-aries.jpg',
    pdfUrl: '/fichas-tecnicas/producto-uno.pdf'
  },
  {
    id: 'producto-dos',
    nombre: 'Producto Industrial Dos',
    codigo: 'REF-002',
    categoria: 'Categoría Uno',
    especificacion: 'Grado Técnico • Presentación Estándar',
    descripcion: 'Materia prima seleccionada con trazabilidad por lote y documentación técnica completa disponible para su operación.',
    aplicaciones: ['Formulaciones', 'Limpieza industrial', 'Procesos operativos'],
    imagen: '/imagenes/costales-aries.jpg',
    pdfUrl: '/fichas-tecnicas/producto-dos.pdf'
  },
  {
    id: 'producto-tres',
    nombre: 'Producto Industrial Tres',
    codigo: 'REF-003',
    categoria: 'Categoría Dos',
    especificacion: 'Alta Pureza • Diversas Presentaciones',
    descripcion: 'Solución especializada diseñada para optimizar rendimientos industriales con entregas puntuales y respaldo técnico.',
    aplicaciones: ['Industria alimentaria', 'Textil y curtiduría', 'Saneamiento'],
    imagen: '/imagenes/costales-aries.jpg',
    pdfUrl: '/fichas-tecnicas/producto-tres.pdf'
  },
  {
    id: 'producto-cuatro',
    nombre: 'Producto Industrial Cuatro',
    codigo: 'REF-004',
    categoria: 'Categoría Tres',
    especificacion: 'Especialidad Industrial • Abastecimiento Continuo',
    descripcion: 'Insumo comercial e industrial con estricto control de almacenamiento y disponibilidad por volumen o tarima.',
    aplicaciones: ['Mantenimiento', 'Procesos generales', 'Transformación'],
    imagen: '/imagenes/costales-aries.jpg',
    pdfUrl: '/fichas-tecnicas/producto-cuatro.pdf'
  }
];
