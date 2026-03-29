import { Book } from '../types/book'

// Mock book data for testing when API is unavailable
export const MOCK_BOOKS: Book[] = [
  {
    id: 'mock-1',
    title: 'The Ministry for the Future',
    authors: ['Kim Stanley Robinson'],
    description:
      'A masterpiece of the imagination, The Ministry for the Future is a powerful call to arms and a vision for what might be possible if humanity rises to the challenge of climate change.',
    pageCount: 563,
    publishedDate: '2020-10-06',
    publisher: 'Orbit',
    categories: ['Fiction', 'Science Fiction'],
    imageLinks: {
      thumbnail:
        'https://books.google.com/books/content?id=c6hhDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api',
    },
  },
  {
    id: 'mock-2',
    title: 'Project Hail Mary',
    authors: ['Andy Weir'],
    description:
      'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish.',
    pageCount: 496,
    publishedDate: '2021-05-04',
    publisher: 'Ballantine Books',
    categories: ['Fiction', 'Science Fiction'],
    imageLinks: {
      thumbnail:
        'https://books.google.com/books/content?id=1NtbEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api',
    },
  },
  {
    id: 'mock-3',
    title: 'Braiding Sweetgrass',
    authors: ['Robin Wall Kimmerer'],
    description:
      'As a botanist and member of the Citizen Potawatomi Nation, Robin Wall Kimmerer braids together indigenous wisdom and scientific knowledge to show how plants can offer both a lens for understanding the world and a path to living sustainably.',
    pageCount: 390,
    publishedDate: '2013-10-01',
    publisher: 'Milkweed Editions',
    categories: ['Nature', 'Science'],
    imageLinks: {
      thumbnail:
        'https://books.google.com/books/content?id=H5jIAgAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api',
    },
  },
  {
    id: 'mock-4',
    title: 'Tomorrow, and Tomorrow, and Tomorrow',
    authors: ['Gabrielle Zevin'],
    description:
      'Two kids meet in a hospital gaming room in 1987. One is visiting her sister, the other is recovering from a car accident. The days and months are long there. Their love of video games becomes a refuge, and eventually a passion.',
    pageCount: 416,
    publishedDate: '2022-07-05',
    publisher: 'Knopf',
    categories: ['Fiction'],
    imageLinks: {
      thumbnail:
        'https://books.google.com/books/content?id=g2lmEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api',
    },
  },
  {
    id: 'mock-5',
    title: 'The Overstory',
    authors: ['Richard Powers'],
    description:
      'An Air Force loadmaster in the Vietnam War is shot out of the sky, then saved by falling into a banyan. An artist inherits a hundred years of photographic portraits, all of the same doomed American chestnut.',
    pageCount: 502,
    publishedDate: '2018-04-03',
    publisher: 'W. W. Norton & Company',
    categories: ['Fiction'],
    imageLinks: {
      thumbnail:
        'https://books.google.com/books/content?id=rDlDDwAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api',
    },
  },
  {
    id: 'mock-6',
    title: 'Demon Copperhead',
    authors: ['Barbara Kingsolver'],
    description:
      'Demon Copperhead is set in the mountains of southern Appalachia. It\'s the story of a boy born to a teenage single mother in a single-wide trailer, with no assets beyond his dead father\'s good looks and copper-colored hair.',
    pageCount: 560,
    publishedDate: '2022-10-18',
    publisher: 'Harper',
    categories: ['Fiction'],
    imageLinks: {
      thumbnail:
        'https://books.google.com/books/content?id=SgRsEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api',
    },
  },
  {
    id: 'mock-7',
    title: 'Four Thousand Weeks',
    authors: ['Oliver Burkeman'],
    description:
      'The average human lifespan is absurdly, terrifyingly finite. If you live to be eighty, you\'ll have about four thousand weeks on this earth. Nobody needs telling there isn\'t enough time. We\'re obsessed with our lengthening to-do lists, our overfilled inboxes.',
    pageCount: 288,
    publishedDate: '2021-08-10',
    publisher: 'Farrar, Straus and Giroux',
    categories: ['Self-Help', 'Philosophy'],
    imageLinks: {
      thumbnail:
        'https://books.google.com/books/content?id=2sQiEAAAQBAJ&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api',
    },
  },
  {
    id: 'mock-8',
    title: 'Red Mars',
    authors: ['Kim Stanley Robinson'],
    description:
      'For centuries, the red planet has enticed the people of Earth. Now an international group of scientists has colonized Mars. Leaving Earth forever, these 100 people have traveled nine months to reach their new home.',
    pageCount: 572,
    publishedDate: '1992-01-01',
    publisher: 'Bantam Spectra',
    categories: ['Science Fiction'],
    imageLinks: {
      thumbnail:
        'https://books.google.com/books/content?id=W1zNhXPKVJUC&printsec=frontcover&img=1&zoom=1&edge=curl&source=gbs_api',
    },
  },
]

export function searchMockBooks(query: string): Book[] {
  const lowerQuery = query.toLowerCase()
  return MOCK_BOOKS.filter(
    (book) =>
      book.title.toLowerCase().includes(lowerQuery) ||
      book.authors.some((author) => author.toLowerCase().includes(lowerQuery)) ||
      book.description?.toLowerCase().includes(lowerQuery)
  )
}
