import ContentDisplayComponent from "@/components/ContentDisplayComponent";
import { getDocuments } from "@/lib/doc";
import { getDocsByAuthor } from "@/utils/doc-utils";

export default async function AuthorPage({ params }) {
    const { name } = await params;
    const allDocs = await getDocuments();

    const authoredDocs = getDocsByAuthor(allDocs, decodeURIComponent(name));
    return (
        <div>
            <ContentDisplayComponent id={authoredDocs[0].id} />
        </div>
    );
}