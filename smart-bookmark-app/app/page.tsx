"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { User } from "@supabase/supabase-js"

import AuthSection from "./components/AuthButton"
import BookmarkForm from "./components/BookmarkForm"
import BookmarkList from "./components/BookmarkList"

// Bookmark type
type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
}

export default function Home() {
  // Logged-in user
  const [user, setUser] = useState<User | null>(null)

  // All bookmarks for the current user
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])

  // Check current user on mount and listen for auth changes
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }

    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  // Fetch bookmarks + subscribe to realtime updates
  useEffect(() => {
    if (!user) return

    fetchBookmarks()

    const channel = supabase
      .channel("bookmarks-changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "bookmarks",
        },
        () => {
          fetchBookmarks()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user])

  // Fetch bookmarks from database
  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false })

    if (data) {
      setBookmarks(data)
    }
  }

  // Trigger Google OAuth login
  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    })
  }

  // Logout current user
  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  // Add new bookmark
  const addBookmark = async (title: string, url: string) => {
    if (!user) return

    await supabase.from("bookmarks").insert([
      {
        title,
        url,
        user_id: user.id,
      },
    ])
  }

  // Delete bookmark
  const deleteBookmark = async (id: string) => {
    await supabase.from("bookmarks").delete().eq("id", id)
  }

  // If not logged in, show login UI
  if (!user) {
    return (
      <AuthSection
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
    )
  }

  // Logged-in UI
  return (
    <div className="max-w-xl mx-auto mt-20 space-y-6">
      <AuthSection
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <BookmarkForm onAdd={addBookmark} />

      <BookmarkList
        bookmarks={bookmarks}
        onDelete={deleteBookmark}
      />
    </div>
  )
}
