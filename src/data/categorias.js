export const CATEGORIAS = [
  { id: 'hamburguesas', nombre: 'Hamburguesas' },
  { id: 'acompanamientos', nombre: 'Acompañamientos' },
  { id: 'bebidas', nombre: 'Bebidas' },
  { id: 'postres', nombre: 'Postres' },
  { id: 'combos', nombre: 'Combos' },
]

export const obtenerNombreCategoria = (id) =>
  CATEGORIAS.find((categoria) => categoria.id === id)?.nombre ?? 'Sin categoría'
