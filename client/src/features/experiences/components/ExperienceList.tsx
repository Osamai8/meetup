
import Spinner from "@/features/shared/components/ui/Spinner";
import { ExperienceCard } from "./ExperienceCard";
import { ExperienceForList } from "../types";

type ExperienceListProps = {
    experiences: ExperienceForList[];
    isLoading: boolean;
    noExperienceMessage?: string;
}

export function ExperienceList({
    experiences,
    isLoading,
    noExperienceMessage = "No experiences found"
}: ExperienceListProps) {
    if (isLoading) {
        return (
            <div className="flex justify-center">
                <Spinner />
            </div>
        )
    }

    if (experiences.length === 0) {
        return (
            <div className="flex justify-center">
                <p>{noExperienceMessage}</p>
            </div>
        )
    }
    return (
        <div className="space-y-4">
            {experiences.map((experience) => (
                <ExperienceCard key={experience.id} experience={experience} />
            ))}
        </div>
    );
}