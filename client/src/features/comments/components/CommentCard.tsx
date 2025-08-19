import Card from "@/features/shared/components/ui/Card";
import { CommentForList } from "../types";

type CommentCardProps = {
    comment: CommentForList;
}
export function CommentCard({ comment }: CommentCardProps) {
    return <Card className="overflow-hidden p-0">
        <div className="space-y-4 p-4">
            <CommentCardHeader comment={comment} />
            <CommentCardContent comment={comment} />
        </div>
    </Card>
}

type CommentCardHeaderProps = Pick<CommentCardProps, "comment">;

function CommentCardHeader({ comment }: CommentCardHeaderProps) {
    return (
        <div className="flex items-center gap-2">
            <div>{comment.user.name}</div>
            <time>{new Date(comment.createdAt).toLocaleDateString()}</time>
        </div>
    )
}

type CommentCardContentProps = Pick<CommentCardProps, "comment">;

function CommentCardContent({ comment }: CommentCardContentProps) {
    return <div className="text-sm text-gray-500">{comment.content}</div>
}
