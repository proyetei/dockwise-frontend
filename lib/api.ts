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

export interface AuthResponse {
  token: string;
  email: string;
  userId: string;
  expiresAt: string;
}

const TOKEN_KEY = "dockwise-token";
const SESSION_KEY = "dockwise-session-id";

export const auth = {
  getToken: (): string | null =>
    typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null,

  setToken: (token: string) =>
    localStorage.setItem(TOKEN_KEY, token),

  clearToken: () =>
    localStorage.removeItem(TOKEN_KEY),

  isLoggedIn: (): boolean =>
    auth.getToken() !== null,
};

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

    // Attach JWT to every request if present
    this.client.interceptors.request.use((config) => {
      const token = auth.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  private getOrCreateSessionId(): string {
    if (typeof window === "undefined") return "";
    let sessionId = localStorage.getItem(SESSION_KEY);
    if (!sessionId) {
      sessionId = this.generateUUID();
      localStorage.setItem(SESSION_KEY, sessionId);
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

  // ── Auth ──────────────────────────────────────────────────────────────────

  async googleLogin(idToken: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>("/api/auth/google", { idToken });
    auth.setToken(response.data.token);
    return response.data;
  }

  async register(email: string, password: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>("/api/auth/register", { email, password });
    auth.setToken(response.data.token);
    return response.data;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.client.post<AuthResponse>("/api/auth/login", { email, password });
    auth.setToken(response.data.token);
    return response.data;
  }

  logout() {
    auth.clearToken();
  }

  // ── Analysis ──────────────────────────────────────────────────────────────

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

  async getUserHistory(limit = 20): Promise<AnalysisReport[]> {
    const response = await this.client.get<AnalysisReport[]>(
      `/api/analysis/user?limit=${limit}`
    );
    return response.data;
  }

  async getAnalysisById(id: string): Promise<AnalysisReport> {
    const response = await this.client.get<AnalysisReport>(`/api/analysis/${id}`);
    return response.data;
  }

  async getFixedDockerfile(id: string): Promise<{ fixedDockerfile: string }> {
    const response = await this.client.post<{ fixedDockerfile: string }>(
      `/api/analysis/${id}/fix`
    );
    return response.data;
  }
}

export default new DockwiseAPI();
