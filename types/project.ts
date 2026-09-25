export type ProjectStatus = "working" | "complete";

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status?: ProjectStatus;
  href?: string;
  image?: string;
};
