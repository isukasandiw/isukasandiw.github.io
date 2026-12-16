export const publication = {
  title: "Decomposing the Effects of Randomization in Column Subset Selection",
  venue: "Engineering Research Unit (ERU) Symposium 2026",
  institution: "University of Moratuwa",
};

type Training = { id: string; title: string; provider: string; ongoing?: boolean };

export const training: Training[] = [
  { id: "aws-generative-ai", title: "Generative AI Foundations", provider: "AWS Academy" },
  { id: "kaggle-intro", title: "Introduction to Machine Learning", provider: "Kaggle" },
  { id: "kaggle-explainability", title: "Machine Learning Explainability", provider: "Kaggle" },
  { id: "wso2-devops", title: "Linux Administration & DevOps Engineering Training", provider: "WSO2", ongoing: true },
  { id: "quantum", title: "Quantum Computing, Filtering, and Control", provider: "University of Peradeniya", ongoing: true },
];

export const leadership = [
  { role: "Member – Finance Committee", organization: "Society for Innovation Engineering and Entrepreneurship (SIEE)", affiliation: "Faculty of Engineering, University of Moratuwa", period: "October 2024 – Present" },
  { role: "Organizing Committee Member – CyberRush, CodeJam 2025", organization: "Department of Computer Science and Engineering", affiliation: "University of Moratuwa", period: "April 2025 – May 2025" },
  { role: "Delegate Handling Head – Seed Funding Project", organization: "Society for Innovation Engineering and Entrepreneurship (SIEE)", period: "April 2025 – November 2025" },
];
