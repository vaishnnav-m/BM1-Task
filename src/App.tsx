import { useEffect, useState } from "react"
import type { User } from "./types/users.types";
import LoadingSpinner from "./components/LoadingSpinner";
import { UserCard } from "./components/UserCard";
import { db } from "./db/db";
import { mapUserFromApi } from "./utils/mapUsers";

function App() {
  const url: string = import.meta.env.VITE_API_URL
  const [users, setUsers] = useState<User[] | null>(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fetchUsers = async (forceRefresh = false) => {
    setIsLoading(true);
    setIsError(false);

    try {
      if (!forceRefresh) {
        const cachedUsers = await db.users.toArray();
        if (cachedUsers.length > 0) {
          setUsers(cachedUsers);
          return;
        }
      }

      await db.users.clear();

      const res = await fetch(url);
      const data = await res.json();

      const mappedUsers = data.results.map(mapUserFromApi);

      await db.users.bulkAdd(mappedUsers);

      const storedUsers = await db.users.toArray();
      setUsers(storedUsers);

    } catch (error) {
      setIsError(true);
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 relative overflow-x-hidden selection:bg-cyan-500/30 transition-colors duration-300">
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 dark:bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 dark:bg-cyan-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20">
        {/* Hero Section */}
        <header className="mb-16 text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-400 via-cyan-400 to-emerald-400">
              Community
            </span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Discover the amazing people shaping our future. Connect, collaborate, and grow with a network of global talent.
          </p>
          <div className="flex flex-col items-center gap-6 mt-8">
            {users && (
              <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-slate-400 backdrop-blur-sm">
                Total Users: <span className="text-cyan-400">{users.length}</span>
              </div>
            )}

            <button
              onClick={() => fetchUsers(true)}
              className="group relative px-6 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 font-medium overflow-hidden transition-all hover:text-white hover:border-cyan-500/50 hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.3)]"
            >
              <div className="absolute inset-0 bg-linear-to-r from-indigo-500/10 via-cyan-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center gap-2">
                <svg className="w-4 h-4 transition-transform duration-500 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh List
              </span>
            </button>
          </div>

        </header>

        {/* Loading State */}
        {isLoading && (
          <div className="flex h-64 items-center justify-center">
            <LoadingSpinner />
          </div>
        )}

        {/* Error State */}
        {(isError || (!users && !isLoading)) && (
          <div className="flex h-64 flex-col items-center justify-center text-center space-y-4 p-8 rounded-2xl bg-white/50 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10">
            <span className="text-red-400 text-xl font-medium">Something went wrong</span>
            <span className="text-slate-500">Failed to fetch users. Please try again later.</span>
          </div>
        )}

        {/* Users Grid */}
        {!isLoading && users && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {users.map((user) => (
              <UserCard key={user.username} user={user} onDelete={fetchUsers} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
