import { BRAND_NAME } from '../constants';
import type { Assessment, AssessmentAttempt, Interview, ScoringRubric, Decision, Appeal, SupportTicket, AuditLog, FraudFlag, AIRecommendation, Policy } from '../types';

const d = (n: number) => new Date(Date.now() - n * 86400000).toISOString();

export const seedAssessments: Assessment[] = [
  { id: 'as1', vacancyId: 'v1', title: 'Technical Skills Assessment', type: 'technical', description: 'Evaluate core software engineering competencies including algorithms, system design, and coding best practices.', durationMinutes: 90, questions: [
    { id: 'q1', question: 'Design a distributed caching system for a national-scale citizen portal. Describe your architecture choices.', type: 'essay', maxScore: 25, rubric: 'Evaluate architectural thinking, scalability considerations.' },
    { id: 'q2', question: 'Given an array of integers, find the longest increasing subsequence. Explain complexity.', type: 'coding', maxScore: 25, rubric: 'Correct algorithm, optimal complexity analysis, clean code.' },
    { id: 'q3', question: 'A REST API endpoint is experiencing high latency under load. Walk through your debugging approach.', type: 'short_answer', maxScore: 25, rubric: 'Systematic debugging approach, profiling tools, optimization strategies.' },
    { id: 'q4', question: 'Which of the following is NOT a characteristic of microservices architecture?', type: 'multiple_choice', options: ['Independent deployment', 'Shared database schema', 'Polyglot persistence', 'Bounded context'], correctAnswer: 'Shared database schema', maxScore: 25 },
  ], createdBy: 'u5', createdAt: d(40) },
  { id: 'as2', vacancyId: 'v4', title: 'Full Stack Technical Challenge', type: 'technical', description: 'Full stack development challenge covering frontend, backend, and database design.', durationMinutes: 120, questions: [
    { id: 'q5', question: 'Build a React component that renders a searchable, paginated data table with sorting. Describe state management.', type: 'essay', maxScore: 30, rubric: 'Component architecture, state management, performance.' },
    { id: 'q6', question: 'Design a GraphQL schema for a multi-tenant SaaS platform with user, org, and subscription models.', type: 'coding', maxScore: 35, rubric: 'Schema design, relationships, authorization.' },
    { id: 'q7', question: 'Explain the CAP theorem and how it applies to choosing between SQL and NoSQL for a global app.', type: 'short_answer', maxScore: 35, rubric: 'Depth of understanding, practical application.' },
  ], createdBy: 'u6', createdAt: d(35) },
];

export const seedAttempts: AssessmentAttempt[] = [
  { id: 'aa1', assessmentId: 'as1', applicantId: 'u1', startedAt: d(20), submittedAt: d(19), score: 82, maxScore: 100, answers: [
    { questionId: 'q1', response: 'Multi-tier caching with Redis at app layer, CDN for static assets, database query caching...', score: 21, feedback: 'Strong architecture, consider cache invalidation' },
    { questionId: 'q2', response: 'function LIS(nums) { const dp = new Array(nums.length).fill(1); for (let i = 1; i < nums.length; i++) { for (let j = 0; j < i; j++) { if (nums[i] > nums[j]) dp[i] = Math.max(dp[i], dp[j] + 1); } } return Math.max(...dp); }', score: 22, feedback: 'Correct O(n^2), could discuss O(n log n)' },
    { questionId: 'q3', response: 'Check APM tools like Datadog to identify bottlenecks. Common causes: N+1 queries, missing indexes, throttled downstream services.', score: 20, feedback: 'Good systematic approach' },
    { questionId: 'q4', response: 'Shared database schema', score: 25, feedback: 'Correct' },
  ], gradedBy: 'u5', gradedAt: d(17), status: 'graded' },
];

export const seedInterviews: Interview[] = [
  { id: 'i1', applicationId: 'a1', vacancyId: 'v1', applicantId: 'u1', type: 'video', scheduledAt: d(8), durationMinutes: 60, interviewers: ['u5'], status: 'completed', notes: 'Strong technical and cultural fit', scores: [
    { interviewerId: 'u5', criteria: 'Technical Depth', score: 42, maxScore: 50, comment: 'Excellent system design knowledge' },
    { interviewerId: 'u5', criteria: 'Problem Solving', score: 22, maxScore: 25, comment: 'Good analytical approach' },
    { interviewerId: 'u5', criteria: 'Communication', score: 20, maxScore: 25, comment: 'Clear and articulate' },
  ], overallScore: 84, feedback: 'Highly recommended for hire' },
  { id: 'i2', applicationId: 'a4', vacancyId: 'v4', applicantId: 'u1', type: 'video', scheduledAt: d(10), durationMinutes: 45, interviewers: ['u6'], status: 'completed', notes: 'Outstanding full stack capabilities', scores: [
    { interviewerId: 'u6', criteria: 'Technical Skills', score: 45, maxScore: 50, comment: 'Deep full stack knowledge' },
    { interviewerId: 'u6', criteria: 'System Design', score: 23, maxScore: 25, comment: 'Excellent distributed systems understanding' },
  ], overallScore: 90, feedback: 'Strong hire' },
  { id: 'i3', applicationId: 'a7', vacancyId: 'v6', applicantId: 'u1', type: 'video', scheduledAt: d(6), durationMinutes: 60, interviewers: ['u6'], status: 'completed', notes: 'Strong DevOps experience', scores: [
    { interviewerId: 'u6', criteria: 'Cloud Infrastructure', score: 44, maxScore: 50, comment: 'Deep AWS expertise' },
    { interviewerId: 'u6', criteria: 'Automation', score: 22, maxScore: 25, comment: 'Strong CI/CD knowledge' },
  ], overallScore: 88, feedback: 'Recommend hire' },
];

export const seedRubrics: ScoringRubric[] = [
  { id: 'sr1', vacancyId: 'v1', eligibilityWeight: 10, qualificationsWeight: 20, experienceWeight: 20, credentialsWeight: 15, assessmentWeight: 15, interviewWeight: 10, skillsWeight: 10, updatedAt: d(30) },
  { id: 'sr2', vacancyId: 'v4', eligibilityWeight: 10, qualificationsWeight: 20, experienceWeight: 20, credentialsWeight: 10, assessmentWeight: 20, interviewWeight: 10, skillsWeight: 10, updatedAt: d(25) },
  { id: 'sr3', vacancyId: 'v6', eligibilityWeight: 10, qualificationsWeight: 15, experienceWeight: 25, credentialsWeight: 10, assessmentWeight: 15, interviewWeight: 15, skillsWeight: 10, updatedAt: d(20) },
];

export const seedDecisions: Decision[] = [
  { id: 'd1', applicationId: 'a4', applicantId: 'u1', vacancyId: 'v4', outcome: 'approved', rationale: 'Exceptional technical skills, strong cultural fit, and outstanding interview performance.', decidedBy: 'u6', decidedAt: d(1), appealable: true },
];

export const seedAppeals: Appeal[] = [
  { id: 'ap1', decisionId: 'd1', applicantId: 'u1', reason: 'I believe my experience score was not accurately weighted given my 6+ years of relevant experience.', evidence: ['/docs/u1_experience_appendix.pdf'], status: 'pending', submittedAt: d(0), resolvedAt: null, resolvedBy: null, resolutionNotes: '' },
];

export const seedTickets: SupportTicket[] = [
  { id: 't1', userId: 'u3', subject: 'Document upload failing with malware scan', description: 'My CISSP certificate PDF keeps failing to upload with a malware scan error. The file is clean.', priority: 'high', status: 'in_progress', assignedTo: 'u7', createdAt: d(5), updatedAt: d(2), resolvedAt: null, messages: [
    { id: 'm1', senderId: 'u3', content: 'The upload keeps failing with error code SCAN_FAILED. Please help.', attachments: [], createdAt: d(5) },
    { id: 'm2', senderId: 'u7', content: 'We are investigating the malware scanner false positive. We will escalate to the security team.', attachments: [], createdAt: d(3) },
  ] },
  { id: 't2', userId: 'u5', subject: 'Vacancy capacity limit reached unexpectedly', description: 'Our Software Engineer vacancy shows capacity warning but we have only filled 2 of 5 positions.', priority: 'medium', status: 'open', assignedTo: null, createdAt: d(1), updatedAt: d(1), resolvedAt: null, messages: [] },
];

export const seedAuditLogs: AuditLog[] = [
  { id: 'al1', userId: 'u5', action: 'VERIFY_CREDENTIAL', resource: 'credential', resourceId: 'cred1', details: 'Verified BSc Computer Science degree for Alice Johnson', ipAddress: '10.0.1.45', timestamp: d(20), severity: 'info' },
  { id: 'al2', userId: 'u6', action: 'UPDATE_SCORING_RUBRIC', resource: 'scoring_rubric', resourceId: 'sr2', details: 'Updated assessment weight from 15 to 20 for Full Stack Developer vacancy', ipAddress: '10.0.2.12', timestamp: d(25), severity: 'info' },
  { id: 'al3', userId: 'u7', action: 'APPROVE_ORGANISATION', resource: 'organisation', resourceId: 'org2', details: 'Approved TechCorp Global as verified private organisation', ipAddress: '10.0.0.1', timestamp: d(180), severity: 'info' },
  { id: 'al4', userId: 'u3', action: 'FAILED_LOGIN', resource: 'auth', resourceId: 'u3', details: 'Multiple failed login attempts from IP 185.220.101.32', ipAddress: '185.220.101.32', timestamp: d(2), severity: 'warning' },
  { id: 'al5', userId: 'u7', action: 'FRAUD_FLAG', resource: 'user', resourceId: 'u3', details: 'Suspicious login activity detected from unusual geographic location', ipAddress: '10.0.0.1', timestamp: d(2), severity: 'critical' },
];

export const seedFraudFlags: FraudFlag[] = [
  { id: 'ff1', userId: 'u3', flagType: 'suspicious_login', description: 'Login attempt from IP geolocated to Moscow, Russia while user is based in Lagos, Nigeria', detectedAt: d(2), resolvedAt: null, resolvedBy: null, severity: 'high' },
];

export const seedAIRecommendations: AIRecommendation[] = [
  { id: 'ai1', applicationId: 'a1', matchScore: 92, explanation: 'Strong alignment with required skills (TypeScript, React, Node.js, AWS). Experience at TechCorp demonstrates relevant enterprise-scale development.', matchedSkills: ['TypeScript', 'React', 'Node.js', 'AWS', 'PostgreSQL', 'Docker'], missingSkills: ['Kubernetes', 'GraphQL'], suggestedCVImprovements: ['Highlight leadership experience', 'Add quantifiable impact metrics', 'Include GraphQL project experience'], biasFlags: [], createdAt: d(30) },
  { id: 'ai2', applicationId: 'a4', matchScore: 95, explanation: 'Exceptional match. All required skills verified with 6+ years of relevant experience. Cloud architecture expertise highly relevant.', matchedSkills: ['TypeScript', 'React', 'Node.js', 'AWS', 'MongoDB', 'GraphQL', 'Docker'], missingSkills: ['Redis'], suggestedCVImprovements: ['Add Redis experience even if minimal', 'Emphasize system design case studies'], biasFlags: [], createdAt: d(25) },
];

export const seedPolicies: Policy[] = [
  { id: 'p1', title: 'Privacy Policy', content: `${BRAND_NAME} is committed to protecting your personal data in compliance with GDPR and applicable data protection regulations.`, type: 'privacy', version: '2.1', effectiveDate: d(90), acceptedBy: ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7'] },
  { id: 'p2', title: 'Terms of Service', content: `By using ${BRAND_NAME}, you agree to the terms governing the use of the platform for recruitment, applicant tracking, and related services.`, type: 'terms', version: '3.0', effectiveDate: d(90), acceptedBy: ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7'] },
  { id: 'p3', title: 'Code of Conduct', content: 'All users must maintain professional conduct, respect privacy, and adhere to fair recruitment practices.', type: 'code_of_conduct', version: '1.2', effectiveDate: d(60), acceptedBy: ['u5', 'u6', 'u7'] },
];