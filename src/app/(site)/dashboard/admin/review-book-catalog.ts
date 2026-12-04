interface ReviewBookResource {
  key: string
  title: string
  detail: string
  kind: string
  driveId: string | null
}

interface ReviewBook {
  id: string
  title: string
  language: string
  level: string
  version: string
  byline: string
  description: string
  cover: string
  resources: readonly ReviewBookResource[]
}

const DRIVE_FILE_ID = /^[A-Za-z0-9_-]{10,}$/

export function readyReviewBooks(books: readonly ReviewBook[]) {
  return books.flatMap(({ resources, ...book }) => {
    const files = resources.flatMap(({ driveId, ...resource }) => (
      driveId && DRIVE_FILE_ID.test(driveId)
        ? [{ ...resource, href: `https://drive.google.com/file/d/${driveId}/view` }]
        : []
    ))

    return files.length > 0 && files.length === resources.length ? [{ ...book, files }] : []
  })
}

export type ReadyReviewBook = ReturnType<typeof readyReviewBooks>[number]
