import axios, { AxiosInstance } from "axios";

export enum Severity {
  Critical = 3,
  Warning = 2,
  Info = 1,
}

export enum RuleCategory {
  Security = "Security",
  Performance = "Performance",
  Size = "Size",
  Maintainability = "Maintainability",
}

export interface ViolationSummary {
  total: number;
  critical: number;
  warning: number;
  info: number;
}

export interface ScoreBreakdown {
  security: number;
  performance: number;
  size: number;
  maintainability: number;
}

export interface CategoryScore {
  category: string;
  score: number;
  passCount: number;
  violationCount: number;
}

export interface DockerfileInstruction {
  lineNumber: number;
  instruction: string;
  arguments: string;
  rawText: string;
  isComment: boolean;
  isBlank: boolean;
  stageIndex: number;
  stageAlias: string | null;
  baseImage: string | null;
}

export interface RuleViolation {
  ruleId: string;
  title: string;
  message: string;
  suggestion: string;
  lineNumber: number;
  offendingText: string | null;
  severity: Severity;
    category: number;
}

export function getCategoryName(categoryNum: number): RuleCategory {
  const categories = [
    RuleCategory.Security,
    RuleCategory.Performance,
    RuleCategory.Size,
    RuleCategory.Maintainability,
  ];
  return categories[categoryNum] || RuleCategory.Security;

}

export interface AnalysisReport {
  id: string;
  createdAt: string;
  overallScore: number;
  grade: string;
  scoreBreakdown: ScoreBreakdown;
  violationSummary: ViolationSummary;
  categoryScores: CategoryScore[];
  violations: RuleViolation[];
  parsedInstructions: DockerfileInstruction[];
  isMultiStage: boolean;
  stageCount: number;
}

class DockwiseAPI {
  private client: AxiosInstance;
  private sessionId: string;

  constructor(baseURL?: string) {
    this.sessionId = this.getOrCreateSessionId();

    this.client = axios.create({
      baseURL: baseURL || (typeof window !== "undefined" ? "" : process.env.NEXT_PUBLIC_API_URL),
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  private getOrCreateSessionId(): string {
    if (typeof window === "undefined") {
      return "";
    }
    let sessionId = localStorage.getItem("dockwise-session-id");
    if (!sessionId) {
      sessionId = this.generateUUID();
      localStorage.setItem("dockwise-session-id", sessionId);
    }
    return sessionId;
  }

  private generateUUID(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  async analyzeDockerfile(dockerfileContent: string): Promise<AnalysisReport> {
    const response = await this.client.post<AnalysisReport>(
      "/api/analysis",
      { dockerfileContent, sessionId: this.sessionId }
    );
    return response.data;
  }

  async getAnalysisHistory(): Promise<AnalysisReport[]> {
    const response = await this.client.get<AnalysisReport[]>(
      `/api/analysis/session/${this.sessionId}`
    );
    return response.data;
  }

  async getAnalysisById(id: string): Promise<AnalysisReport> {
    const response = await this.client.get<AnalysisReport>(
      `/api/analysis/${id}`
    );
    return response.data;
  }
}

export default new DockwiseAPI();