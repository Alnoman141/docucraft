export function getDocsByTag(docs, tag) {
  return docs.filter((doc) => doc.tags.some((t) => t === tag))
}

export function getDocsByCategory(docs, category) {
  return docs.filter((doc) => doc.category === category)
}

export function getDocsByAuthor(docs, author) {
  return docs.filter((doc) => doc.author == author)
}