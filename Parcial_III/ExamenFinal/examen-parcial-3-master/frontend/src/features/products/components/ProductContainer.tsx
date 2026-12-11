
import type { Category } from '../types'

export function Categories({ categories }: { categories: Category[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <li>
          {(!category.name || !category.description) ? (
            <a>No hay categorias registradas</a>
          ) : (
            <>
              <a> {category.name} </a>
              <a> {category.description} </a>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}
