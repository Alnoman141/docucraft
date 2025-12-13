import Link from "next/link"

const Tag = ({tag}) => {
  return (
    <Link
      key={tag}
      href={`/tags/${tag}`}
      className="inline-block bg-green-100 text-green-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-full">{tag}</Link>
  )
}

export default Tag