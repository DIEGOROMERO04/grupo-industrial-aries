export interface ProductoSimple {
  nombre: string;
  pdfUrl?: string;
}

export const listaProductos: ProductoSimple[] = [
  // Productos con ficha técnica PDF
  { nombre: 'Sal Molida (Cloruro de Sodio - 25 kg)', pdfUrl: '/fichas-tecnicas/sal-molida.pdf' },
  { nombre: 'Sal en Grano (Cloruro de Sodio - 25 kg)', pdfUrl: '/fichas-tecnicas/sal-en-grano.pdf' },
  
  // Productos sin PDF (se agregan súper rápido solo con el nombre)
  { nombre: 'Ácido Acético Glacial' },
  { nombre: 'Ácido Bórico' },
  { nombre: 'Ácido Cítrico' },
  { nombre: 'Ácido Clorhídrico' },
  { nombre: 'Ácido Fosfórico' },
  { nombre: 'Ácido Sulfúrico' },
  { nombre: 'Alcohol Isopropílico' },
  { nombre: 'Bicarbonato de Sodio' },
  { nombre: 'Carbonato de Calcio' },
  { nombre: 'Cloruro de Calcio' },
  { nombre: 'Glicerina' },
  { nombre: 'Hipoclorito de Sodio' },
  { nombre: 'Sosa Cáustica en Escamas' },
  { nombre: 'Sosa Cáustica Líquida' },
];
