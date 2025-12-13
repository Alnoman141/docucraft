import ContentDisplayComponent from "@/components/ContentDisplayComponent"

export default async function ContentPage({ params }) {
  const { contentId } = await params

  return <ContentDisplayComponent id={contentId} />
}
