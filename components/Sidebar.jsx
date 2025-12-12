import Link from "next/link"

export default function Sidebar({ docs }) {
  const roots = docs.filter((doc) => doc.parent === null)

  const nonRoots = Object.groupBy(
    docs.filter((doc) => doc.parent !== null),
    ({ parent }) => parent
  )

  return (
    <nav className="hidden lg:mt-10 lg:block">
      <ul role="list" className="border-l border-transparent">
        {roots.map((root) => (
          <li key={root.id} className="relative">
            <Link
              aria-current="page"
              className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-900 transition dark:text-white"
              href={`/docs/${root.id}`}
            >
              <span className="truncate">{root.title}</span>
            </Link>
            {nonRoots[root.id] && (
              <ul role="list" className="mt-2 border-l border-zinc-200 pl-4">
                {nonRoots[root.id].map((child) => (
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
