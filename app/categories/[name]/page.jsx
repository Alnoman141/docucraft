import ContentDisplayComponent from "@/components/ContentDisplayComponent";
import { getDocuments } from "@/lib/doc";
import { getDocsByCategory } from "@/utils/doc-utils";

export default async function CategoriesPage({ params }){
    const { name } = await params;
    const allDocs = await getDocuments();

    const categorizedDocs = getDocsByCategory(allDocs, name);
    return (
        <div>
            <ContentDisplayComponent id={categorizedDocs[0].id} />
        </div>
    );
}