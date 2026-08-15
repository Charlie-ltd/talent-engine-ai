export type UserRole = "applicant" | "government" | "private" | "super_admin";

export type RecruitmentStage =
  | "applied"
  | "eligibility"
  | "credential_verification"
  | "assessment"
  | "interview"
  | "shortlisted"
  | "final_review"
  | "decision";

export type DecisionOutcome = "approved" | "rejected" | "waitlisted" | "reserve";

export type VerificationStatus = "pending" | "verified" | "failed" | "expired";
export type AssessmentType = "technical" | "aptitude" | "personality" | "written";
export type TicketPriority = "low" | "medium" | "high" | "critical";
export type TicketStatus = "open" | "assigned" | "in_progress" | "resolved" | "closed";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  createdAt: string;
  lastActive: string;
}

export interface ApplicantProfile {
  userId: string;
  headline: string;
  bio: string;
  location: string;
  phone: string;
  skills: string[];
  languages: string[];
  education: Education[];
  experience: Experience[];
  certifications: Certification[];
  documents: Document[];
  preferences: JobPreferences;
  profileCompletion: number;
  isVerified: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number | null;
  isCurrent: boolean;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string | null;
  verificationStatus: VerificationStatus;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  verificationStatus: VerificationStatus;
  malwareScanPassed: boolean;
  url: string;
}

export interface JobPreferences {
  roleType: string[];
  locations: string[];
  salaryMin: number;
  salaryMax: number;
  remotePreference: "remote" | "hybrid" | "onsite" | "any";
  industries: string[];
}

export interface Organisation {
  id: string;
  name: string;
  type: "government" | "private";
  domain: string;
  logo: string;
  description: string;
  verified: boolean;
  verificationDocs: Document[];
  subscriptionPlan: SubscriptionPlan;
  createdAt: string;
  recruiterIds: string[];
}

export interface JobVacancy {
  id: string;
  organisationId: string;
  title: string;
  description: string;
  department: string;
  location: string;
  type: "full-time" | "part-time" | "contract" | "temporary";
  remotePolicy: "remote" | "hybrid" | "onsite";
  salaryMin: number;
  salaryMax: number;
  currency: string;
  requiredSkills: string[];
  preferredSkills: string[];
  experienceLevel: "entry" | "mid" | "senior" | "lead";
  vacancies: number;
  filled: number;
  capacityWarning: boolean;
  status: "draft" | "published" | "closed" | "filled";
  stage: RecruitmentStage;
  createdAt: string;
  closingDate: string;
  campaignId?: string;
}

export interface Campaign {
  id: string;
  organisationId: string;
  name: string;
  description: string;
  jobIds: string[];
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  status: "active" | "paused" | "completed";
  applicationsCount: number;
}

export interface Application {
  id: string;
  vacancyId: string;
  applicantId: string;
  stage: RecruitmentStage;
  score: number;
  weightedScore: number;
  eligibilityScore: number;
  qualificationsScore: number;
  experienceScore: number;
  credentialsScore: number;
  assessmentScore: number;
  interviewScore: number;
  skillsScore: number;
  notes: string;
  recruiterNotes: string;
  recruiterNotesLocked: boolean;
  appliedAt: string;
  updatedAt: string;
  cvVersionId?: string;
  aiMatchScore?: number;
}

export interface Credential {
  id: string;
  applicantId: string;
  type: "degree" | "certificate" | "license" | "id_document" | "reference";
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate: string | null;
  status: VerificationStatus;
  verifiedBy: string | null;
  verifiedAt: string | null;
  documentUrl: string;
  malwareScanPassed: boolean;
  apiVerificationId: string | null;
}

export interface Assessment {
  id: string;
  vacancyId: string;
  title: string;
  type: AssessmentType;
  description: string;
  durationMinutes: number;
  questions: AssessmentQuestion[];
  createdBy: string;
  createdAt: string;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  type: "multiple_choice" | "essay" | "coding" | "short_answer";
  options?: string[];
  correctAnswer?: string;
  maxScore: number;
  rubric?: string;
}

export interface AssessmentAttempt {
  id: string;
  assessmentId: string;
  applicantId: string;
  startedAt: string;
  submittedAt: string | null;
  score: number | null;
  maxScore: number;
  answers: Answer[];
  gradedBy: string | null;
  gradedAt: string | null;
  status: "pending" | "in_progress" | "submitted" | "graded";
}

export interface Answer {
  questionId: string;
  response: string;
  score: number | null;
  feedback: string | null;
}

export interface Interview {
  id: string;
  applicationId: string;
  vacancyId: string;
  applicantId: string;
  type: "video" | "phone" | "in_person" | "written";
  scheduledAt: string;
  durationMinutes: number;
  interviewers: string[];
  status: "scheduled" | "completed" | "cancelled" | "rescheduled";
  notes: string;
  scores: InterviewScore[];
  overallScore: number | null;
  feedback: string;
}

export interface InterviewScore {
  interviewerId: string;
  criteria: string;
  score: number;
  maxScore: number;
  comment: string;
}

export interface ScoringRubric {
  id: string;
  vacancyId: string;
  eligibilityWeight: number;
  qualificationsWeight: number;
  experienceWeight: number;
  credentialsWeight: number;
  assessmentWeight: number;
  interviewWeight: number;
  skillsWeight: number;
  updatedAt: string;
}

export interface Decision {
  id: string;
  applicationId: string;
  applicantId: string;
  vacancyId: string;
  outcome: DecisionOutcome;
  rationale: string;
  decidedBy: string;
  decidedAt: string;
  appealable: boolean;
}

export interface Appeal {
  id: string;
  decisionId: string;
  applicantId: string;
  reason: string;
  evidence: string[];
  status: "pending" | "under_review" | "upheld" | "dismissed";
  submittedAt: string;
  resolvedAt: string | null;
  resolvedBy: string | null;
  resolutionNotes: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
  messages: TicketMessage[];
}

export interface TicketMessage {
  id: string;
  senderId: string;
  content: string;
  attachments: string[];
  createdAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: "free" | "starter" | "professional" | "enterprise";
  price: number;
  currency: string;
  maxVacancies: number;
  maxActiveCampaigns: number;
  aiFeatures: boolean;
  apiAccess: boolean;
  prioritySupport: boolean;
  customBranding: boolean;
  interval: "monthly" | "yearly";
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId: string;
  details: string;
  ipAddress: string;
  timestamp: string;
  severity: "info" | "warning" | "critical";
}

export interface FraudFlag {
  id: string;
  userId: string;
  flagType: "suspicious_login" | "fake_document" | "multiple_accounts" | "payment_fraud" | "identity_theft";
  description: string;
  detectedAt: string;
  resolvedAt: string | null;
  resolvedBy: string | null;
  severity: "low" | "medium" | "high" | "critical";
}

export interface AIRecommendation {
  id: string;
  applicationId: string;
  matchScore: number;
  explanation: string;
  matchedSkills: string[];
  missingSkills: string[];
  suggestedCVImprovements: string[];
  biasFlags: string[];
  createdAt: string;
}

export interface Policy {
  id: string;
  title: string;
  content: string;
  type: "privacy" | "terms" | "code_of_conduct" | "data_retention";
  version: string;
  effectiveDate: string;
  acceptedBy: string[];
}