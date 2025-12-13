"use client"

import Image from "next/image"
import Link from "next/link"
import useDebounce from "@/hooks/useDebounce"
import { useState } from "react"

export default function Search({ docs }) {
  const [searchResults, setSearchResults] = useState([])
  const [keyword, setKeyword] = useState("")

  const handleSearchChange = (e) => {
    const value = e.target.value
    setKeyword(value)

    doSearch(value)
  }

  const doSearch = useDebounce((value) => {
    const trimmedValue = value.trim().toLowerCase()
    const found = docs.filter((doc) =>
      doc.title.toLowerCase().includes(trimmedValue)
    )

    setSearchResults(found)
  }, 500)

  return (
    <div className="relative hidden lg:block lg:max-w-md lg:flex-auto">
      <button
        type="button"
        className="focus:[&amp;:not(:focus-visible)]:outline-none hidden h-8 w-full items-center gap-2 rounded-full bg-white pl-2 pr-3 text-sm text-zinc-500 ring-1 ring-zinc-900/10 transition hover:ring-zinc-900/20 dark:bg-white/5 dark:text-zinc-400 dark:ring-inset dark:ring-white/10 dark:hover:ring-white/20 lg:flex"
      >
        <Image
          src="/icons/search.svg"
          className="h-5 w-5"
          width={100}
          height={24}
          alt="Search Icon"
        />
        <input
          type="text"
          placeholder="Search..."
          value={keyword}
          className="flex-1 focus:border-none focus:outline-none"
          onChange={handleSearchChange}
        />
        <kbd className="ml-auto w-auto text-2xs text-zinc-400 dark:text-zinc-500">
          <kbd className="font-sans">Ctrl </kbd>
          <kbd className="font-sans">K</kbd>
        </kbd>
      </button>
      {keyword && keyword.trim().length > 0 && (
        <div className="absolute left-0 top-12 z-[999] w-full rounded-md bg-white p-4 shadow">
          <p className="!text-lg">
            Showing results for
            <span className="font-semibold">"{keyword}":</span>
          </p>
          <ul role="list" className="divide-y divide-gray-100 [&>*]:py-2">
            {searchResults.map((doc, index) => (
              <li key={index} className="">
                <Link
                  className="transition-all hover:text-emerald-600"
                  href={`/docs/${doc.id}`}
                  onClick={() => setKeyword("")}
                >
                  {doc.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
