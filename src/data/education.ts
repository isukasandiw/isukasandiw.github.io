import type { EducationEntry } from "@/types/portfolio";

export const education: EducationEntry[] = [
  {
    institution: "University of Moratuwa",
    qualification: "B.Sc. Engineering (Hons) in Computer Science and Engineering",
    period: "2023 – 2027 (expected)",
    facts: [
      { label: "CGPA", value: "3.55 / 4.00" },
      { label: "Minor", value: "Mathematics" },
    ],
    distinction: { title: "Dean’s List Honoree", detail: "Semester 1, 2023 · GPA 3.94 / 4.00" },
  },
  {
    institution: "Mahinda Rajapaksha College, Matara",
    qualification: "G.C.E. Advanced Level · Physical Science Stream",
    period: "2021 (2022)",
    facts: [
      { label: "District rank", value: "3" },
      { label: "Island rank", value: "43" },
      { label: "Z-score", value: "2.6696" },
    ],
    subjects: ["Combined Mathematics · A", "Physics · A", "Chemistry · A"],
  },
];
