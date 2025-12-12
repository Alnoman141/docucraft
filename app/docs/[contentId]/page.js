export default async function ContentPage({ params }) {
  const { contentId } = await params;

  return (
    <div>
      {contentId}
    </div>
  );
}
