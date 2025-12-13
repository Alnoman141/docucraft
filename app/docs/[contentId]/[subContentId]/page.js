import ContentDisplayComponent from "@/components/ContentDisplayComponent"

export default async function subContentPage({ params }) {
  const { subContentId } = await params

  return <ContentDisplayComponent id={subContentId} />
}
