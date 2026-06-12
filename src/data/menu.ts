import type { MenuItem } from '@/types/index';

export const menuItems: MenuItem[] = [
  // Tapas Frías
  {
    name: 'Anchoas del Cantábrico',
    description: 'Con mantequilla de trufa blanca y pan tostado de masa madre',
    price: 11,
    category: 'tapas-frias',
  },
  {
    name: 'Jamón Ibérico de Bellota',
    description: '36 meses de curación, con pan con tomate y aceite de arbequina',
    price: 18,
    category: 'tapas-frias',
  },
  {
    name: 'Ensaladilla de Langostinos',
    description: 'Langostinos de Sanlúcar, mayonesa casera, huevas de trucha',
    price: 13,
    category: 'tapas-frias',
  },
  {
    name: 'Gazpacho Andaluz',
    description: 'Tomate de la huerta, pepino, pimiento verde, vaso o cuenco',
    price: 8,
    category: 'tapas-frias',
  },
  {
    name: 'Carpaccio de Pulpo',
    description: 'Con vinagreta de cítricos, alcaparras y aceite de pimentón',
    price: 14,
    category: 'tapas-frias',
  },
  {
    name: 'Tabla de Quesos Ibéricos',
    description: 'Selección de cuatro quesos con membrillo artesano y nueces',
    price: 16,
    category: 'tapas-frias',
  },

  // Tapas Calientes
  {
    name: 'Croquetas de Jamón Ibérico',
    description: 'Bechamel sedosa, jamón de bellota, crujiente perfecto (6 uds.)',
    price: 10,
    category: 'tapas-calientes',
  },
  {
    name: 'Patatas Bravas AZAHAR',
    description: 'Nuestra salsa brava, alioli de ajo negro, cebollino fresco',
    price: 7,
    category: 'tapas-calientes',
  },
  {
    name: 'Calamares a la Andaluza',
    description: 'Fritos en aceite de oliva virgen, limón y mayonesa de azafrán',
    price: 12,
    category: 'tapas-calientes',
  },
  {
    name: 'Pimientos de Padrón',
    description: 'A la plancha con sal gruesa de Ibiza y aceite de hojiblanca',
    price: 7,
    category: 'tapas-calientes',
  },
  {
    name: 'Gambas al Ajillo',
    description: 'Gambas frescas, ajo laminado, guindilla, aceite de oliva virgen extra',
    price: 14,
    category: 'tapas-calientes',
  },
  {
    name: 'Tortilla Española',
    description: 'Jugosa al punto, cebolla caramelizada, pimiento rojo asado',
    price: 9,
    category: 'tapas-calientes',
  },
  {
    name: 'Pan con Tomate y Embutidos',
    description: 'Pan de cristal, tomate de temporada, lomo, chorizo y salchichón',
    price: 11,
    category: 'tapas-calientes',
  },

  // Carnes
  {
    name: 'Secreto Ibérico a la Brasa',
    description: 'Con pisto manchego y romesco de frutos secos',
    price: 19,
    category: 'carnes',
  },
  {
    name: 'Chuletón de Ávila',
    description: 'Para dos personas, 800g, con patatas panadera y pimientos asados',
    price: 54,
    category: 'carnes',
  },
  {
    name: 'Carrillera de Ternera Estofada',
    description: 'Vino tinto de Ribera del Duero, puré de patata trufado',
    price: 21,
    category: 'carnes',
  },
  {
    name: 'Presa Ibérica con Espárragos',
    description: 'Presa de bellota, espárragos blancos a la plancha, salsa de avellanas',
    price: 22,
    category: 'carnes',
  },

  // Postres
  {
    name: 'Crema Catalana',
    description: 'Clásica con azúcar quemado, helado de vainilla de Madagascar',
    price: 7,
    category: 'postres',
  },
  {
    name: 'Torrija Caramelizada',
    description: 'Brioche artesano, leche infusionada con canela, helado de turrón',
    price: 8,
    category: 'postres',
  },
  {
    name: 'Tarta de Queso San Sebastián',
    description: 'Queso de La Vera, mermelada de higo con pedro ximénez',
    price: 8,
    category: 'postres',
  },
  {
    name: 'Coulant de Chocolate',
    description: 'Corazón fundente de Valrhona 70%, helado de vainilla (15 min.)',
    price: 9,
    category: 'postres',
  },
  {
    name: 'Sorbete de Limón y Jerez',
    description: 'Limón de Murcia, fino en rama, menta fresca',
    price: 6,
    category: 'postres',
  },

  // Bebidas
  {
    name: 'Manzanilla "La Guita"',
    description: 'Sanlúcar de Barrameda — fresco, salino, elegante. Copa / Botella',
    price: 4,
    category: 'bebidas',
  },
  {
    name: 'Albariño Rías Baixas',
    description: 'Do Ferreiro — notas de cítrico y melocotón. Copa / Botella',
    price: 6,
    category: 'bebidas',
  },
  {
    name: 'Rioja Crianza',
    description: 'Muga — tempranillo con crianza en roble americano. Copa / Botella',
    price: 6,
    category: 'bebidas',
  },
  {
    name: 'Vermut Artesano de la Casa',
    description: 'Con naranja, aceituna gordal y chips de jamón',
    price: 6,
    category: 'bebidas',
  },
  {
    name: 'Sangría AZAHAR',
    description: 'Vino tinto, brandy de Jerez, naranja, canela y frutas de temporada',
    price: 8,
    category: 'bebidas',
  },
];

export const categories = [
  { id: 'tapas-frias',     label: 'Tapas Frías' },
  { id: 'tapas-calientes', label: 'Tapas Calientes' },
  { id: 'carnes',          label: 'Carnes' },
  { id: 'postres',         label: 'Postres' },
  { id: 'bebidas',         label: 'Vinos y Bebidas' },
] as const;
