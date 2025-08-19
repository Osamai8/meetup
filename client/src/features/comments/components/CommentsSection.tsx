import { trpc } from "@/trpc";
import { Experience } from "@advanced-react/server/database/schema";
import { CommentsList } from "./CommentsList";

type CommentsSectionProps = {
    experienceId: Experience['id'];
    commentsCount: number;
}
export function CommentsSection({ experienceId, commentsCount }: CommentsSectionProps) {
    const commentsQuery = trpc.comments.byExperienceId.useQuery({ experienceId }, {
        enabled: commentsCount > 0,
    });

    if (commentsQuery.error) {
        return <div className="semi-bold">Something went wrong</div>
    }

    return <div className="space-y-4">
        <h3 className="semi-bold">Comments {commentsCount}</h3>
        <CommentsList
            comments={commentsQuery.data ?? []}
            isLoading={commentsQuery.isLoading}
        />
    </div>
}