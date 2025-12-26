export interface YearData {
  organizationName: string;
  platformUsage: {
    minutesOnPlatform: string;
    standardsCreated: string;
    governanceWorkflows: string;
    assetsConnected: string;
    riskAssessments: string;
  };
  riskPosture: {
    risksAssessed: string;
    risksClosed: string;
    kriTracked: string;
    riskReduction: string;
  };
  compliance: {
    controlsMapped: string;
    evidenceItems: string;
    complianceGapsClosed: string;
    frameworks: string[];
  };
  audit: {
    auditsExecuted: string;
    prepTimeReduction: string;
    findingsClosed: string;
  };
  artefact: {
    totalArtefacts: string;
  };
  dspm: {
    dataRepositories: string;
    dataRisksIdentified: string;
    remediationSpeed: string;
  };
  governance: {
    automatedWorkflows: string;
    ownershipTracked: string;
  };
}

export const defaultYearData: YearData = {
  organizationName: "Your Organization",
  platformUsage: {
    minutesOnPlatform: "12,450",
    standardsCreated: "8",
    governanceWorkflows: "24",
    assetsConnected: "156",
    riskAssessments: "47",
  },
  riskPosture: {
    risksAssessed: "342",
    risksClosed: "287",
    kriTracked: "45",
    riskReduction: "68%",
  },
  compliance: {
    controlsMapped: "523",
    evidenceItems: "1,847",
    complianceGapsClosed: "89",
    frameworks: ["ISO 27001", "NDPA", "CBN", "SOC 2", "GDPR"],
  },
  audit: {
    auditsExecuted: "12",
    prepTimeReduction: "45%",
    findingsClosed: "67",
  },
  artefact: {
    totalArtefacts: "2,341",
  },
  dspm: {
    dataRepositories: "234",
    dataRisksIdentified: "156",
    remediationSpeed: "92%",
  },
  governance: {
    automatedWorkflows: "78",
    ownershipTracked: "100%",
  },
};
