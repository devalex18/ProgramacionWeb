import { api } from '../../../conf/Api'
import type { Category } from '../types'

export async function getCategory(page: number, limit: number): Promise<Category> {
  const { data } = await api.get<Category>('/categories', {
    params: { page, limit },
  })

  return data
}