// Static data until PostgreSQL is integrated.
const photos: Photo[] = [
  {
    id: 1,
    title: 'Above the clouds',
    category: 'Nature',
    author: 'Maya Chen',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1100&q=85',
    shape: 'portrait',
  },
  {
    id: 2,
    title: 'Quiet corners',
    category: 'Architecture',
    author: 'Alex Morgan',
    imageUrl: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1100&q=85',
    shape: 'landscape',
  },
  {
    id: 3,
    title: 'Into the wild',
    category: 'Wildlife',
    author: 'Jordan Lee',
    imageUrl: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1100&q=85',
    shape: 'portrait',
  },
  {
    id: 4,
    title: 'Golden hour',
    category: 'Travel',
    author: 'Sam Rivera',
    imageUrl: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1100&q=85',
    shape: 'landscape',
  },
  {
    id: 5,
    title: 'Little details',
    category: 'Macro',
    author: 'Noah Kim',
    imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1100&q=85',
    shape: 'square',
  },
  {
    id: 6,
    title: 'A slower pace',
    category: 'Landscape',
    author: 'Taylor Reed',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1100&q=85',
    shape: 'landscape',
  },
]

export default defineEventHandler((): Photo[] => photos)

