"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import {
  getDocsByAuthor,
  getDocsByCategory,
  getDocsByTag,
} from "@/utils/doc-utils"

export default function Sidebar({ docs }) {
  const pathname = usePathname()
  const [rootNodes, setRootNodes] = useState([])
  const [nonRootNodes, setNonRootNodes] = useState({})

  useEffect(() => {
    let matchedDocs = docs

    // console.log("Sidebar pathname:", pathname)

    if (pathname.includes("/tags")) {
      const tag = pathname.split("/")[2]
      matchedDocs = getDocsByTag(docs, tag)
    } else if (pathname.includes("/categories")) {
      const category = pathname.split("/")[2]
      matchedDocs = getDocsByCategory(docs, category)
    } else if (pathname.includes("/author")) {
      const author = pathname.split("/")[2]
      const decodedAuthor = decodeURIComponent(author)
      matchedDocs = getDocsByAuthor(docs, decodedAuthor)
    }

    const roots = matchedDocs.filter((doc) => doc.parent === null)

    const nonRoots = Object.groupBy(
      matchedDocs.filter((doc) => doc.parent !== null),
      ({ parent }) => parent
    )

    const nonRootsKeys = Reflect.ownKeys(nonRoots)
    nonRootsKeys.forEach((key) => {
      const foundInKeys = roots.find((root) => root.id === key)

      if (!foundInKeys) {
        const foundInDocs = docs.find((doc) => doc.id === key)
        if (foundInDocs) {
          roots.push(foundInDocs)
        }
      }
    })

    roots.sort((a, b) => {
      if (a.order < b.order) {
        return -1
      }
      if (a.order > b.order) {
        return 1
      }
      return 0
    })

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRootNodes([...roots])
    setNonRootNodes({ ...nonRoots })
  }, [pathname])

  return (
    <nav className="hidden lg:mt-10 lg:block">
      <ul role="list" className="border-l border-transparent">
        {rootNodes.map((root) => (
          <li key={root.id} className="relative">
            <Link
              aria-current="page"
              className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-900 transition dark:text-white"
              href={`/docs/${root.id}`}
            >
              <span className="truncate">{root.title}</span>
            </Link>
            {nonRootNodes[root.id] && (
              <ul role="list" className="mt-2 border-l border-zinc-200 pl-4">
                {nonRootNodes[root.id].map((child) => (
                  <li key={child.id} className="relative">
                    <Link
                      className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-700 transition hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-500"
                      href={`/docs/${root.id}/${child.id}`}
                    >
                      <span className="truncate">{child.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
