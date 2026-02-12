"use client"

type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
}

type Props = {
  bookmarks: Bookmark[]
  onDelete: (id: string) => void
}

export default function BookmarkList({ bookmarks, onDelete }: Props) {
  // Renders all bookmarks
  return (
    <div className="space-y-3">
      {bookmarks.map((bookmark) => (
        <div
          key={bookmark.id}
          className="border p-3 rounded flex justify-between items-center"
        >
          <div>
            <p className="font-medium">{bookmark.title}</p>
            <a
              href={bookmark.url}
              target="_blank"
              className="text-blue-500 text-sm"
            >
              {bookmark.url}
            </a>
          </div>

          <button
            onClick={() => onDelete(bookmark.id)}
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}
