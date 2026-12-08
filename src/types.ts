// {
//   "data": [
//     {
//       "id": 2,
//       "documentId": "jx6mux6sa9zrmi20rvs9m4d2",
//       "name": "Спагетти",
//       "age": 2,
//       "species": "Корелла",
//       "color": "Желтый",
//       "canTalk": true,
//       "createdAt": "2026-12-03T07:37:49.193Z",
//       "updatedAt": "2026-12-03T07:37:49.193Z",
//       "publishedAt": "2026-12-03T07:37:49.234Z"
//     },
//     {
//       "id": 11,
//       "documentId": "xpxzz2q5y5zi3p9w7bp3teg0",
//       "name": "Моцарт",
//       "age": 1,
//       "species": "волнистый",
//       "color": "голубой",
//       "canTalk": true,
//       "createdAt": "2026-12-03T07:40:52.276Z",
//       "updatedAt": "2026-12-03T07:46:55.774Z",
//       "publishedAt": "2026-12-03T07:46:55.835Z"
//     },
//     {
//       "id": 12,
//       "documentId": "djlldg1p344y1llpfez311mx",
//       "name": "Игорь Синяк",
//       "age": 5,
//       "species": "Жакко",
//       "color": "Голубой",
//       "canTalk": true,
//       "createdAt": "2026-12-03T07:42:05.141Z",
//       "updatedAt": "2026-12-03T07:47:37.483Z",
//       "publishedAt": "2026-12-03T07:47:37.567Z"
//     },
//     {
//       "id": 13,
//       "documentId": "z9h0r2pud2u98oy1zvffs5j0",
//       "name": "Лера",
//       "age": 5,
//       "species": "Неразлучник",
//       "color": "оранжевый",
//       "canTalk": true,
//       "createdAt": "2026-12-03T07:44:07.596Z",
//       "updatedAt": "2026-12-03T07:48:30.845Z",
//       "publishedAt": "2026-12-03T07:48:30.884Z"
//     },
//     {
//       "id": 14,
//       "documentId": "jowpxnqc9dyraf9gakwo3ytn",
//       "name": "Топа",
//       "age": 4,
//       "species": "Ара",
//       "color": "Красный",
//       "canTalk": true,
//       "createdAt": "2026-12-03T07:41:19.704Z",
//       "updatedAt": "2026-12-03T07:49:09.104Z",
//       "publishedAt": "2026-12-03T07:49:09.138Z"
//     },
//     {
//       "id": 16,
//       "documentId": "ujg8c6x4z4qmjqb7y083yrlg",
//       "name": "Абама",
//       "age": 7,
//       "species": "Кеа",
//       "color": "Темно-зеленый",
//       "canTalk": true,
//       "createdAt": "2026-12-03T07:51:37.325Z",
//       "updatedAt": "2026-12-03T07:51:37.325Z",
//       "publishedAt": "2026-12-03T07:51:37.384Z"
//     }
//   ],
//   "meta": {
//     "pagination": {
//       "page": 1,
//       "pageSize": 25,
//       "pageCount": 1,
//       "total": 6
//     }
//   }
// }

export interface Root {
  data: Daum[]
  meta: Meta
}

export interface Daum {
  id: number
  documentId: string
  name: string
  age: number
  species: string
  color: string
  canTalk: boolean
  createdAt: string
  updatedAt: string
  publishedAt: string
}

export interface Meta {
  pagination: Pagination
}

export interface Pagination {
  page: number
  pageSize: number
  pageCount: number
  total: number
}
