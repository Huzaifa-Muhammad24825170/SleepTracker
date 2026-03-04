export type EducationSection = {
  title: string;
  points: string[];
};

export type EducationTopic = {
  id: string;
  title: string;
  icon: string;
  description: string;
  sections: EducationSection[];
};
