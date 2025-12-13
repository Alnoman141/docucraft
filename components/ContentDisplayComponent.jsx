import { getContentById } from "@/lib/doc"
import Link from "next/link"
import Tag from "./Tag"

export default async function ContentDisplayComponent({ id }) {
  const documentContent = await getContentById(id)

  return (
    <article className="prose prose-slate dark:prose-invert max-w-none p-6 sm:p-10 bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-lg shadow-sm">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        {documentContent.title}
      </h1>

      <div className="text-gray-700 dark:text-gray-300 mb-4 text-sm">
        <span>Published On: {documentContent.date}</span> by{" "}
        <Link
          className="text-green-600 hover:text-green-700 underline"
          href={`/author/${documentContent.author}`}
        >
          {documentContent.author}
        </Link>{" "}
        under the{" "}
        <Link
          className="text-green-600 hover:text-green-700 underline"
          href={`/categories/${documentContent.category}`}
        >
          {documentContent.category}
        </Link>{" "}
        category.
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {documentContent.tags &&
          documentContent.tags.map((tag) => <Tag key={tag} tag={tag} />)}
      </div>

      <div
        className="lead text-gray-700 dark:text-gray-300 leading-relaxed mb-4"
        dangerouslySetInnerHTML={{ __html: documentContent.contentHtml }}
      />
    </article>
  )
}
