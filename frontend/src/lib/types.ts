export type SpeakerId = 'A' | 'B' | 'C';
export interface IssueVerdict { issue: string; winner: SpeakerId | null; confidence: number; rationale: string[] }
export interface ConductScores {
  fallacy_rate: Record<SpeakerId, number>
  toxicity_rate: Record<SpeakerId, number>
  interruption_rate: Record<SpeakerId, number>
  empathy_score: Record<SpeakerId, number>
  evidence_rate: Record<SpeakerId, number>
  eq_score: Record<SpeakerId, number>
}
export interface TraitIndicator { trait: string; level: 'low'|'medium'|'high'; speaker: SpeakerId; confidence: number; notes: string }
export interface Evidence { speaker: SpeakerId; turn_index: number; span: string; label: string }
export interface Resource { name: string; url: string; type: string }
export interface AnalysisResponse {
  summary: string;
  verdict: IssueVerdict;
  conduct: ConductScores;
  traits: TraitIndicator[];
  evidence: Evidence[];
  resources: Resource[];
  disclaimers: string[];
}
