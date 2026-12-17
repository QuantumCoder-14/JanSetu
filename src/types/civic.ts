export type EmbeddingDimensions = 2048 | 1024 | 512 | 256;

export type SchemeCategory =
  | 'Agriculture & Farmers'
  | 'Healthcare & Insurance'
  | 'Education & Scholarships'
  | 'Livelihood & MSME'
  | 'Housing & Urban Civic'
  | 'Women & Social Security'
  | 'Legal Aid & Rights';

export interface CivicDocument {
  id: string;
  title: string;
  regionalTitle: string;
  category: SchemeCategory;
  documentLanguage: string;
  authority: string;
  benefitSummary: string;
  passage: string;
  eligibility: string[];
  documentsRequired: string[];
  helpline: string;
  officialPortal: string;
}

export interface SearchResultItem {
  document: CivicDocument;
  score: number;
  rank: number;
  crossLingualMatch: boolean;
  queryScript: string;
  matchedConcepts: string[];
}

export type RetrievalStrategy = 'multi-view' | 'single-vector';

export interface SearchResponse {
  query: string;
  normalizedQuery?: string;
  confidenceLevel?: 'high' | 'moderate' | 'low';
  detectedScript: string;
  dimensions: EmbeddingDimensions;
  nativeDimensions: number;
  retrievalStrategy: RetrievalStrategy;
  engineMode: 'param2-live' | 'param2-compatible-local';
  modelId: string;
  latencyMs: number;
  results: SearchResultItem[];
}

export interface DepartmentDefinition {
  id: string;
  name: string;
  code: string;
  slaHours: number;
  officerRole: string;
  seedText: string;
}

export interface GrievanceTicket {
  id: string;
  citizenText: string;
  language: string;
  wardOrDistrict: string;
  submittedAt: string;
  departmentId: string;
  departmentName: string;
}

export interface GrievanceRouteResponse {
  ticketId: string;
  citizenText: string;
  detectedScript: string;
  dimensions: EmbeddingDimensions;
  nativeDimensions: number;
  engineMode: 'param2-live' | 'param2-compatible-local';
  modelId: string;
  latencyMs: number;
  routedDepartment: {
    id: string;
    name: string;
    code: string;
    slaHours: number;
    officerRole: string;
    confidence: number;
  };
  departmentScores: Array<{
    departmentId: string;
    departmentName: string;
    score: number;
  }>;
  duplicateMatches: Array<{
    ticket: GrievanceTicket;
    similarity: number;
    isLikelyDuplicate: boolean;
  }>;
}

export interface EvaluationCaseResult {
  id: string;
  query: string;
  queryLanguage: string;
  expectedSchemeId: string;
  expectedSchemeTitle: string;
  expectedDocLanguage: string;
  topPredictedId: string;
  topPredictedTitle: string;
  expectedRank: number;
  topScore: number;
  expectedScore: number;
  hardestNegativeScore: number;
  margin: number;
  hitAt1: boolean;
  hitAt3: boolean;
}

export interface EvaluationSummary {
  dimensions: EmbeddingDimensions;
  nativeDimensions: number;
  retrievalStrategy: RetrievalStrategy;
  engineMode: 'param2-live' | 'param2-compatible-local';
  modelId: string;
  totalCases: number;
  recallAt1: number;
  recallAt3: number;
  mrr: number;
  avgMargin: number;
  latencyMs: number;
  cases: EvaluationCaseResult[];
}

export interface MatryoshkaDimensionRow {
  dimensions: EmbeddingDimensions;
  effectiveDimensions: number;
  bytesPerVectorFloat32: number;
  bytesPerVectorInt8: number;
  compressionRatio: string;
  recallAt1: number;
  recallAt3: number;
  mrr: number;
  avgMargin: number;
  meanPositiveScore: number;
}

export interface StrategyComparisonSummary {
  dimensions: EmbeddingDimensions;
  singleVector: {
    recallAt1: number;
    recallAt3: number;
    mrr: number;
    avgMargin: number;
  };
  multiView: {
    recallAt1: number;
    recallAt3: number;
    mrr: number;
    avgMargin: number;
  };
  deltaRecallAt1: number;
  deltaMrr: number;
  deltaMargin: number;
}

export interface MatryoshkaComparisonResponse {
  engineMode: 'param2-live' | 'param2-compatible-local';
  modelId: string;
  nativeDimensions: number;
  retrievalStrategy: RetrievalStrategy;
  totalCases: number;
  corpusCount: number;
  latencyMs: number;
  rows: MatryoshkaDimensionRow[];
  strategyComparison: StrategyComparisonSummary;
}

export interface ModelCallLogEntry {
  id: string;
  timestamp: string;
  operation: 'scheme-search' | 'grievance-route' | 'corpus-index' | 'benchmark-eval';
  endpoint: string;
  model: string;
  inputCount: number;
  dimensions: EmbeddingDimensions;
  nativeDimensions: number;
  engineMode: 'param2-live' | 'param2-compatible-local';
  durationMs: number;
}
