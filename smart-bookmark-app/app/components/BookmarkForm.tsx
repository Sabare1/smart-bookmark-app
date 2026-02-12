"use client"

import { useState } from "react"

type Props = {
  onAdd: (title: string, url: string) => void
}

export default function BookmarkForm({ onAdd }: Props) {
  // Local input states
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")

  const handleSubmit = () => {
    if (!title || !url) return

    onAdd(title, url)

    // Reset inputs after adding
    setTitle("")
    setUrl("")
  }

  return (
    <div className="space-y-3">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded"
      />
      <input
        type="text"
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="w-full border p-2 rounded"
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded w-full"
      >
        Add Bookmark
      </button>
    </div>
  )
}
