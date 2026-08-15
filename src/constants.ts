import type { RecruitmentStage, DecisionOutcome, VerificationStatus, UserRole } from "./types";

export const BRAND_NAME = "TalentBridge";
export const TAGLINE = "Connecting Qualified People with the Right Opportunities.";
export const CONTACT_EMAIL = "support@talentbridge.com";

export const NAV_ITEMS: Record<UserRole, { label: string; view: string; icon: string }[]> = {
  applicant: [
    { label: "Dashboard", view: "dashboard", icon: "LayoutDashboard" },
    { label: "Jobs", view: "jobs", icon: "Briefcase" },
    { label: "Applications", view: "applications", icon: "FileText" },
    { label: "CV Builder", view: "cv-builder", icon: "ScrollText" },
    { label: "Credentials", view: "credentials", icon: "Shield" },
    { label: "Assessments", view: "assessments", icon: "ClipboardList" },
  ],
  government: [
    { label: "Command Centre", view: "command-centre", icon: "LayoutDashboard" },
    { label: "Vacancies", view: "vacancies", icon: "Briefcase" },
    { label: "Candidates", view: "candidates", icon: "Users" },
    { label: "Campaigns", view: "campaigns", icon: "Megaphone" },
    { label: "Scoring", view: "scoring", icon: "SlidersHorizontal" },
    { label: "Reports", view: "reports", icon: "BarChart3" },
  ],
  private: [
    { label: "Command Centre", view: "command-centre", icon: "LayoutDashboard" },
    { label: "Vacancies", view: "vacancies", icon: "Briefcase" },
    { label: "Candidates", view: "candidates", icon: "Users" },
    { label: "Campaigns", view: "campaigns", icon: "Megaphone" },
    { label: "Billing", view: "billing", icon: "CreditCard" },
    { label: "Reports", view: "reports", icon: "BarChart3" },
  ],
  super_admin: [
    { label: "Platform", view: "platform", icon: "LayoutDashboard" },
    { label: "Organisations", view: "organisations", icon: "Building2" },
    { label: "Users", view: "users", icon: "Users" },
    { label: "Billing", view: "billing", icon: "CreditCard" },
    { label: "Security", view: "security", icon: "Shield" },
    { label: "Audit", view: "audit", icon: "ScrollText" },
  ],
};

export const WORKFLOW_STAGES: { key: RecruitmentStage; label: string; color: string }[] = [
  { key: "applied", label: "Applied", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" },
  { key: "eligibility", label: "Eligibility", color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200" },
  { key: "credential_verification", label: "Credential Verification", color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" },
  { key: "assessment", label: "Assessment", color: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200" },
  { key: "interview", label: "Interview", color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200" },
  { key: "shortlisted", label: "Shortlisted", color: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200" },
  { key: "final_review", label: "Final Review", color: "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200" },
  { key: "decision", label: "Decision", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200" },
];

export const DECISION_BADGES: Record<DecisionOutcome, { label: string; color: string }> = {
  approved: { label: "Approved", color: "bg-emerald-100 text-emerald-800 border-emerald-300" },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-800 border-red-300" },
  waitlisted: { label: "Waitlisted", color: "bg-amber-100 text-amber-800 border-amber-300" },
  reserve: { label: "Reserve", color: "bg-slate-100 text-slate-800 border-slate-300" },
};

export const VERIFICATION_BADGES: Record<VerificationStatus, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-amber-100 text-amber-700 border-amber-300" },
  verified: { label: "Verified", color: "bg-emerald-100 text-emerald-700 border-emerald-300" },
  failed: { label: "Failed", color: "bg-red-100 text-red-700 border-red-300" },
  expired: { label: "Expired", color: "bg-slate-100 text-slate-600 border-slate-300" },
};

export const DEFAULT_SCORING_RUBRIC = {
  eligibilityWeight: 10,
  qualificationsWeight: 20,
  experienceWeight: 20,
  credentialsWeight: 15,
  assessmentWeight: 15,
  interviewWeight: 10,
  skillsWeight: 10,
};

export const ROLES: { value: UserRole; label: string; color: string }[] = [
  { value: "applicant", label: "Applicant", color: "bg-blue-500" },
  { value: "government", label: "Government", color: "bg-indigo-600" },
  { value: "private", label: "Private Company", color: "bg-emerald-600" },
  { value: "super_admin", label: "Super Admin", color: "bg-slate-800" },
];

export const SUBSCRIPTION_PLANS = [
  { id: "free", name: "Free", price: 0, maxVacancies: 3, maxActiveCampaigns: 1, aiFeatures: false, apiAccess: false, prioritySupport: false, customBranding: false },
  { id: "starter", name: "Starter", price: 49, maxVacancies: 10, maxActiveCampaigns: 3, aiFeatures: true, apiAccess: false, prioritySupport: false, customBranding: false },
  { id: "professional", name: "Professional", price: 149, maxVacancies: 50, maxActiveCampaigns: 10, aiFeatures: true, apiAccess: true, prioritySupport: true, customBranding: false },
  { id: "enterprise", name: "Enterprise", price: 499, maxVacancies: 999, maxActiveCampaigns: 50, aiFeatures: true, apiAccess: true, prioritySupport: true, customBranding: true },
];

export const PLATFORM_STATS = {
  totalApplicants: 2847,
  activeVacancies: 156,
  verificationQueue: 43,
  activeCampaigns: 28,
  monthlyRevenue: 84700,
  systemHealth: 99.8,
  pendingAppeals: 12,
  openTickets: 37,
  fraudAlerts: 5,
};