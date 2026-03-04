import { EDUCATION_TOPICS } from "@/lib/education/topics";
import { type EducationTopic } from "@/lib/education/types";

export async function loadEducationTopics(): Promise<EducationTopic[]> {
  return EDUCATION_TOPICS;
}
