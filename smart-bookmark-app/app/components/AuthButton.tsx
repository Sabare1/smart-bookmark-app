"use client"

import { User } from "@supabase/supabase-js"

// Props received from parent (page.tsx)
type Props = {
  user: User | null
  onLogin: () => void
  onLogout: () => void
}

export default function AuthSection({ user, onLogin, onLogout }: Props) {

  // If user is not logged in, show login button
  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <button
          onClick={onLogin}
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Sign in with Google
        </button>
      </div>
    )
  }

  // If user is logged in, show welcome message and logout
    return (
    <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">
        Welcome {
            user.user_metadata?.given_name && user.user_metadata?.family_name
            ? `${user.user_metadata.given_name} ${user.user_metadata.family_name}`
            : user.user_metadata?.full_name || user.email
        }
        </h1>

        <button
        onClick={onLogout}
        className="bg-red-500 text-white px-4 py-2 rounded"
        >
        Logout
        </button>
    </div>
    )

}
