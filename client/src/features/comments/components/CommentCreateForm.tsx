import { Experience } from "@advanced-react/server/database/schema";
import { z } from "zod";
import { commentValidationSchema } from "../../../../../shared/schema/comment";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/features/shared/components/ui/Form";
import { TextArea } from "@/features/shared/components/ui/TextArea";
import { trpc } from "@/trpc";
import { Button } from "@/features/shared/components/ui/Button";
import { useToast } from "@/features/shared/hooks/useToast";

type CommentCreateFormSchema = z.infer<typeof commentValidationSchema>

interface CommentCreateFormProps {
    experienceId: Experience['id'];
}
export function CommentCreateForm({ experienceId }: CommentCreateFormProps) {
    const { toast } = useToast();
    const utils = trpc.useUtils();

    const form = useForm<CommentCreateFormSchema>({
        resolver: zodResolver(commentValidationSchema),
        defaultValues: {
            content: "",
        }
    })

    const addCommentMutation = trpc.comments.add.useMutation({
        onError: (error) => {
            toast({
                title: "Failed to add comment",
                description: error.message,
                variant: "destructive",
            });
        },
        onSuccess: async ({ experienceId }) => {
            await Promise.all([
                utils.comments.byExperienceId.invalidate({ experienceId }),
                utils.experiences.feed.invalidate({})
            ])
            form.reset();

            toast({
                title: "Comment Added Successfully"
            });

        }
    });

    const handleSubmit = form.handleSubmit((data) => {
        addCommentMutation.mutate({
            experienceId,
            content: data.content,
        })
    })

    return <Form {...form}>
        <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                    <FormItem>
                        <FormControl>
                            <TextArea {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <Button type="submit" disabled={addCommentMutation.isPending}>
                {addCommentMutation.isPending ? "Adding..." : "Add Comment"}
            </Button>
        </form>
    </Form>;
}