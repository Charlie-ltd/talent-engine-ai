import type { User, ApplicantProfile, Organisation, Campaign, JobVacancy, Application, Credential, Assessment, AssessmentAttempt, Interview, ScoringRubric, Decision, Appeal, SupportTicket, AuditLog, FraudFlag, AIRecommendation, Policy, UserRole, RecruitmentStage } from "../types";
import { createUsersSeed } from "./usersSeed";
import { seedVacancies, seedApplications, seedCredentials } from "./seedCore";
import { seedAssessments, seedAttempts, seedInterviews, seedRubrics, seedDecisions, seedAppeals, seedTickets, seedAuditLogs, seedFraudFlags, seedAIRecommendations, seedPolicies } from "./seedExtras";

const STORAGE_KEY = "talentbridge_db";

interface DBState {
  users: User[];
  profiles: ApplicantProfile[];
  organisations: Organisation[];
  campaigns: Campaign[];
  vacancies: JobVacancy[];
  applications: Application[];
  credentials: Credential[];
  assessments: Assessment[];
  attempts: AssessmentAttempt[];
  interviews: Interview[];
  rubrics: ScoringRubric[];
  decisions: Decision[];
  appeals: Appeal[];
  tickets: SupportTicket[];
  auditLogs: AuditLog[];
  fraudFlags: FraudFlag[];
  aiRecommendations: AIRecommendation[];
  policies: Policy[];
  activeRole: UserRole;
  activeUserId: string;
  activeView: string;
  notifications: NotificationItem[];
  acceptedPolicies: string[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
}

function buildInitialState(): DBState {
  const seed = createUsersSeed();
  return {
    users: seed.users,
    profiles: seed.profiles,
    organisations: seed.organisations,
    campaigns: seed.campaigns,
    vacancies: seedVacancies,
    applications: seedApplications,
    credentials: seedCredentials,
    assessments: seedAssessments,
    attempts: seedAttempts,
    interviews: seedInterviews,
    rubrics: seedRubrics,
    decisions: seedDecisions,
    appeals: seedAppeals,
    tickets: seedTickets,
    auditLogs: seedAuditLogs,
    fraudFlags: seedFraudFlags,
    aiRecommendations: seedAIRecommendations,
    policies: seedPolicies,
    activeRole: "applicant",
    activeUserId: "u1",
    activeView: "dashboard",
    notifications: [],
    acceptedPolicies: ["p1", "p2", "p3"],
  };
}

let state: DBState;

function loadState(): DBState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DBState;
      return parsed;
    }
  } catch { /* ignore */ }
  return buildInitialState();
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent("db-update", { detail: { timestamp: Date.now() } }));
}

state = loadState();

// --- Reactive Store ---
type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function notify() {
  saveState();
  listeners.forEach((fn) => fn());
}

// --- Getters ---
export function getState() {
  return state;
}

export function getUser(id: string) {
  return state.users.find((u) => u.id === id);
}

export function getCurrentUser() {
  return state.users.find((u) => u.id === state.activeUserId);
}

export function getApplicantProfile(userId: string) {
  return state.profiles.find((p) => p.userId === userId);
}

// --- Setters ---
export function setActiveRole(role: UserRole) {
  state.activeRole = role;
  if (role === "applicant") {
    state.activeUserId = "u1";
    state.activeView = "dashboard";
  } else if (role === "government") {
    state.activeUserId = "u5";
    state.activeView = "command-centre";
  } else if (role === "private") {
    state.activeUserId = "u6";
    state.activeView = "command-centre";
  } else if (role === "super_admin") {
    state.activeUserId = "u7";
    state.activeView = "platform";
  }
  notify();
}

export function setActiveView(view: string) {
  state.activeView = view;
  notify();
}

export function addNotification(notif: Omit<NotificationItem, "id" | "createdAt" | "read">) {
  state.notifications.unshift({
    ...notif,
    id: `n${Date.now()}`,
    createdAt: new Date().toISOString(),
    read: false,
  });
  notify();
}

export function markNotificationRead(id: string) {
  const n = state.notifications.find((n) => n.id === id);
  if (n) n.read = true;
  notify();
}

export function clearNotifications() {
  state.notifications = [];
  notify();
}

// --- Applicant actions ---
export function updateProfile(userId: string, updates: Partial<ApplicantProfile>) {
  const idx = state.profiles.findIndex((p) => p.userId === userId);
  if (idx >= 0) {
    state.profiles[idx] = { ...state.profiles[idx], ...updates };
    notify();
  }
}

export function applyToVacancy(vacancyId: string, applicantId: string) {
  const exists = state.applications.find((a) => a.vacancyId === vacancyId && a.applicantId === applicantId);
  if (exists) return false;
  const now = new Date().toISOString();
  const newApp: Application = {
    id: `a${Date.now()}`,
    vacancyId,
    applicantId,
    stage: "applied",
    score: 0,
    weightedScore: 0,
    eligibilityScore: 0,
    qualificationsScore: 0,
    experienceScore: 0,
    credentialsScore: 0,
    assessmentScore: 0,
    interviewScore: 0,
    skillsScore: 0,
    notes: "New application - under review",
    recruiterNotes: "",
    recruiterNotesLocked: false,
    appliedAt: now,
    updatedAt: now,
    aiMatchScore: Math.floor(Math.random() * 40) + 50,
  };
  state.applications.push(newApp);
  // Update campaign count
  const vac = state.vacancies.find((v) => v.id === vacancyId);
  if (vac) {
    const camp = state.campaigns.find((c) => c.jobIds.includes(vacancyId));
    if (camp) camp.applicationsCount += 1;
  }
  notify();
  return true;
}

export function getApplicationsForUser(userId: string) {
  return state.applications.filter((a) => a.applicantId === userId);
}

export function getVacancies() {
  return state.vacancies;
}

export function getVacancy(id: string) {
  return state.vacancies.find((v) => v.id === id);
}

// --- Recruiter actions ---
export function getOrganisationForRecruiter(userId: string) {
  return state.organisations.find((o) => o.recruiterIds.includes(userId));
}

export function getCampaignsForOrg(orgId: string) {
  return state.campaigns.filter((c) => c.organisationId === orgId);
}

export function getVacanciesForOrg(orgId: string) {
  return state.vacancies.filter((v) => v.organisationId === orgId);
}

export function getApplicationsForVacancy(vacancyId: string) {
  return state.applications.filter((a) => a.vacancyId === vacancyId);
}

export function updateApplicationStage(applicationId: string, stage: RecruitmentStage) {
  const app = state.applications.find((a) => a.id === applicationId);
  if (app) {
    app.stage = stage;
    app.updatedAt = new Date().toISOString();
    notify();
  }
}

export function updateScoringRubric(vacancyId: string, updates: Partial<ScoringRubric>) {
  const idx = state.rubrics.findIndex((r) => r.vacancyId === vacancyId);
  if (idx >= 0) {
    state.rubrics[idx] = { ...state.rubrics[idx], ...updates, updatedAt: new Date().toISOString() };
  } else {
    state.rubrics.push({
      id: `sr${Date.now()}`,
      vacancyId,
      eligibilityWeight: 10,
      qualificationsWeight: 20,
      experienceWeight: 20,
      credentialsWeight: 15,
      assessmentWeight: 15,
      interviewWeight: 10,
      skillsWeight: 10,
      ...updates,
      updatedAt: new Date().toISOString(),
    });
  }
  notify();
}

export function getRubricForVacancy(vacancyId: string) {
  return state.rubrics.find((r) => r.vacancyId === vacancyId);
}

export function getCredentialsForApplicant(applicantId: string) {
  return state.credentials.filter((c) => c.applicantId === applicantId);
}

export function verifyCredential(credentialId: string, verifiedBy: string) {
  const cred = state.credentials.find((c) => c.id === credentialId);
  if (cred) {
    cred.status = "verified";
    cred.verifiedBy = verifiedBy;
    cred.verifiedAt = new Date().toISOString();
    notify();
  }
}

export function getAssessmentsForVacancy(vacancyId: string) {
  return state.assessments.filter((a) => a.vacancyId === vacancyId);
}

export function getAttemptsForUser(userId: string) {
  return state.attempts.filter((a) => a.applicantId === userId);
}

export function getInterviewsForApplication(applicationId: string) {
  return state.interviews.filter((i) => i.applicationId === applicationId);
}

export function getDecisionsForApplicant(applicantId: string) {
  return state.decisions.filter((d) => d.applicantId === applicantId);
}

export function getAppealsForApplicant(applicantId: string) {
  return state.appeals.filter((a) => a.applicantId === applicantId);
}

export function submitAppeal(decisionId: string, applicantId: string, reason: string, evidence: string[]) {
  const newAppeal: Appeal = {
    id: `ap${Date.now()}`,
    decisionId,
    applicantId,
    reason,
    evidence,
    status: "pending",
    submittedAt: new Date().toISOString(),
    resolvedAt: null,
    resolvedBy: null,
    resolutionNotes: "",
  };
  state.appeals.push(newAppeal);
  notify();
}

// --- Super Admin actions ---
export function getAllOrganisations() {
  return state.organisations;
}

export function approveOrganisation(orgId: string) {
  const org = state.organisations.find((o) => o.id === orgId);
  if (org) {
    org.verified = true;
    state.auditLogs.push({
      id: `al${Date.now()}`,
      userId: state.activeUserId,
      action: "APPROVE_ORGANISATION",
      resource: "organisation",
      resourceId: orgId,
      details: `Approved ${org.name} as verified organisation`,
      ipAddress: "10.0.0.1",
      timestamp: new Date().toISOString(),
      severity: "info",
    });
    notify();
  }
}

export function getAllTickets() {
  return state.tickets;
}

export function assignTicket(ticketId: string, assignedTo: string) {
  const ticket = state.tickets.find((t) => t.id === ticketId);
  if (ticket) {
    ticket.assignedTo = assignedTo;
    ticket.status = "assigned";
    ticket.updatedAt = new Date().toISOString();
    notify();
  }
}

export function resolveTicket(ticketId: string) {
  const ticket = state.tickets.find((t) => t.id === ticketId);
  if (ticket) {
    ticket.status = "resolved";
    ticket.resolvedAt = new Date().toISOString();
    ticket.updatedAt = new Date().toISOString();
    notify();
  }
}

export function getAuditLogs() {
  return state.auditLogs;
}

export function getFraudFlags() {
  return state.fraudFlags;
}

export function resolveFraudFlag(flagId: string) {
  const flag = state.fraudFlags.find((f) => f.id === flagId);
  if (flag) {
    flag.resolvedAt = new Date().toISOString();
    flag.resolvedBy = state.activeUserId;
    notify();
  }
}

export function getAIRecommendations() {
  return state.aiRecommendations;
}

export function getPolicies() {
  return state.policies;
}

export function acceptPolicy(policyId: string) {
  if (!state.acceptedPolicies.includes(policyId)) {
    state.acceptedPolicies.push(policyId);
    notify();
  }
}

// --- Reset ---
export function resetDatabase() {
  state = buildInitialState();
  notify();
}

// Reset on first load if corrupt
if (!state.users || state.users.length === 0) {
  state = buildInitialState();
  saveState();
}