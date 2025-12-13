import ContentDisplayComponent from "@/components/ContentDisplayComponent";
import { getDocuments } from "@/lib/doc";
import { getDocsByTag } from "@/utils/doc-utils";

export default async function TagPage({ params }) {
    const allDocs = await getDocuments();
    const { name } = await params;

    const taggedDocs = getDocsByTag(allDocs, name);
    return (
        <div>
            <ContentDisplayComponent id={taggedDocs[0].id} />
        </div>
    );
}