export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type ProjectArchitectureStep = { label: string; description: string };

export type ProjectReference = {
  label: string;
  href: string;
  description?: string;
};

export type ProjectCaseStudy = {
  atGlance: {
    role: string;
    duration: string;
    team: string;
    stack: string;
  };
  problem: string;
  architecture?: ProjectArchitectureStep[];
  contribution: string;
  challenges: string[];
  features: string[];
  decisions: string[];
  metrics?: CaseStudyMetric[];
  outcome: string;
  maturity?: string;
};
