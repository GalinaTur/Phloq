export type PhotoShape = 'portrait' | 'landscape' | 'square'

export interface Photo {
  id: number
  title: string
  category: string
  author: string
  imageUrl: string
  shape: PhotoShape
}

