import type { User, ApplicantProfile, Organisation, Campaign } from "../types";

export interface UsersSeed {
  users: User[];
  profiles: ApplicantProfile[];
  organisations: Organisation[];
  campaigns: Campaign[];
}

export function createUsersSeed(): UsersSeed {
  const now = new Date().toISOString();
  const daysAgo = (d: number) => new Date(Date.now() - d * 86400000).toISOString();

  const users: User[] = [
    { id: "u1", email: "alice@email.com", name: "Alice Johnson", role: "applicant", avatar: "", phone: "+1-555-0101", createdAt: daysAgo(60), lastActive: now },
    { id: "u2", email: "bob@email.com", name: "Bob Mensah", role: "applicant", avatar: "", phone: "+1-555-0102", createdAt: daysAgo(45), lastActive: daysAgo(1) },
    { id: "u3", email: "carol@email.com", name: "Carol Chen", role: "applicant", avatar: "", phone: "+1-555-0103", createdAt: daysAgo(30), lastActive: daysAgo(2) },
    { id: "u4", email: "david@email.com", name: "David Okafor", role: "applicant", avatar: "", phone: "+1-555-0104", createdAt: daysAgo(20), lastActive: now },
    { id: "u5", email: "gov.recruiter@ministry.gov", name: "Sarah Williams", role: "government", avatar: "", phone: "+1-555-0201", createdAt: daysAgo(120), lastActive: now },
    { id: "u6", email: "hr@techcorp.com", name: "James Rodriguez", role: "private", avatar: "", phone: "+1-555-0301", createdAt: daysAgo(90), lastActive: daysAgo(1) },
    { id: "u7", email: "admin@talentbridge.com", name: "Dr. Amara Osei", role: "super_admin", avatar: "", phone: "+1-555-0401", createdAt: daysAgo(365), lastActive: now },
    { id: "u8", email: "emma@email.com", name: "Emma Nkosi", role: "applicant", avatar: "", phone: "+1-555-0105", createdAt: daysAgo(15), lastActive: daysAgo(1) },
  ];

  const profiles: ApplicantProfile[] = [
    { userId: "u1", headline: "Senior Software Engineer & Cloud Architect", bio: "6+ years building scalable distributed systems.", location: "Accra, Ghana", phone: "+1-555-0101", skills: ["TypeScript", "Python", "AWS", "React", "Node.js", "Docker", "Kubernetes", "PostgreSQL", "GraphQL", "CI/CD"], languages: ["English", "Twi"], education: [{ id: "e1", institution: "University of Ghana", degree: "BSc", field: "Computer Science", startYear: 2014, endYear: 2018, isCurrent: false }], experience: [{ id: "x1", company: "TechCorp Global", title: "Senior Software Engineer", startDate: "2020-03-01", endDate: null, isCurrent: true, description: "Leading microservices migration and cloud infrastructure." }], certifications: [{ id: "c1", name: "AWS Solutions Architect", issuer: "Amazon", issueDate: "2021-06-15", expiryDate: "2024-06-15", verificationStatus: "verified" }], documents: [], preferences: { roleType: ["Software Engineering", "Architecture"], locations: ["Accra", "Remote"], salaryMin: 80000, salaryMax: 150000, remotePreference: "hybrid", industries: ["Technology", "Finance"] }, profileCompletion: 85, isVerified: true },
    { userId: "u2", headline: "Data Scientist & ML Engineer", bio: "Passionate about turning data into decisions.", location: "Nairobi, Kenya", phone: "+1-555-0102", skills: ["Python", "R", "TensorFlow", "PyTorch", "SQL", "Tableau", "Spark", "NLP", "Computer Vision"], languages: ["English", "Swahili"], education: [{ id: "e2", institution: "University of Nairobi", degree: "MSc", field: "Data Science", startYear: 2018, endYear: 2020, isCurrent: false }], experience: [{ id: "x2", company: "DataDriven Inc", title: "Data Scientist", startDate: "2020-08-01", endDate: null, isCurrent: true, description: "Building ML models for predictive analytics." }], certifications: [], documents: [], preferences: { roleType: ["Data Science", "ML Engineering"], locations: ["Nairobi", "Remote"], salaryMin: 60000, salaryMax: 120000, remotePreference: "remote", industries: ["Technology", "Healthcare"] }, profileCompletion: 70, isVerified: true },
    { userId: "u3", headline: "Cybersecurity Analyst", bio: "Protecting digital infrastructure with vigilance.", location: "Lagos, Nigeria", phone: "+1-555-0103", skills: ["Network Security", "Penetration Testing", "SIEM", "Python", "Bash", "Compliance", "Risk Assessment", "Cloud Security"], languages: ["English", "Yoruba", "Hausa"], education: [], experience: [], certifications: [{ id: "c2", name: "CISSP", issuer: "ISC2", issueDate: "2022-03-10", expiryDate: "2025-03-10", verificationStatus: "pending" }], documents: [], preferences: { roleType: ["Cybersecurity", "Security Analysis"], locations: ["Lagos", "Abuja", "Remote"], salaryMin: 55000, salaryMax: 100000, remotePreference: "any", industries: ["Technology", "Government", "Finance"] }, profileCompletion: 45, isVerified: false },
    { userId: "u4", headline: "Civil Engineer & Infrastructure Specialist", bio: "Designing sustainable infrastructure for growing communities.", location: "Cape Town, South Africa", phone: "+1-555-0104", skills: ["AutoCAD", "Revit", "Structural Analysis", "Project Management", "GIS", "Sustainable Design", "Construction Management"], languages: ["English", "Afrikaans", "Xhosa"], education: [{ id: "e3", institution: "University of Cape Town", degree: "BEng", field: "Civil Engineering", startYear: 2013, endYear: 2017, isCurrent: false }], experience: [{ id: "x3", company: "InfraBuild Ltd", title: "Civil Engineer", startDate: "2018-01-15", endDate: null, isCurrent: true, description: "Managing large-scale infrastructure projects." }], certifications: [], documents: [], preferences: { roleType: ["Civil Engineering", "Project Management"], locations: ["Cape Town", "Johannesburg", "Durban"], salaryMin: 50000, salaryMax: 95000, remotePreference: "onsite", industries: ["Construction", "Government", "Energy"] }, profileCompletion: 80, isVerified: true },
    { userId: "u8", headline: "Public Policy Analyst", bio: "Driving evidence-based policy for social impact.", location: "Abuja, Nigeria", phone: "+1-555-0105", skills: ["Policy Analysis", "Research", "Data Analysis", "Stata", "SPSS", "Legislative Research", "Stakeholder Engagement", "Report Writing"], languages: ["English", "Hausa"], education: [{ id: "e4", institution: "University of Ibadan", degree: "MPA", field: "Public Administration", startYear: 2019, endYear: 2021, isCurrent: false }], experience: [], certifications: [], documents: [], preferences: { roleType: ["Policy Analysis", "Government Relations"], locations: ["Abuja", "Lagos", "Remote"], salaryMin: 40000, salaryMax: 80000, remotePreference: "hybrid", industries: ["Government", "NGO", "International Development"] }, profileCompletion: 35, isVerified: false },
  ];

  const organisations: Organisation[] = [
    { id: "org1", name: "Ministry of Science & Technology", type: "government", domain: "science.gov.gh", logo: "", description: "Leading science, technology and innovation policy for Ghana.", verified: true, verificationDocs: [], subscriptionPlan: { id: "plan1", name: "enterprise", price: 0, currency: "GHS", maxVacancies: 999, maxActiveCampaigns: 50, aiFeatures: true, apiAccess: true, prioritySupport: true, customBranding: true, interval: "yearly" }, createdAt: daysAgo(365), recruiterIds: ["u5"] },
    { id: "org2", name: "TechCorp Global", type: "private", domain: "techcorp.com", logo: "", description: "Global technology solutions provider.", verified: true, verificationDocs: [], subscriptionPlan: { id: "plan2", name: "professional", price: 149, currency: "USD", maxVacancies: 50, maxActiveCampaigns: 10, aiFeatures: true, apiAccess: true, prioritySupport: true, customBranding: false, interval: "monthly" }, createdAt: daysAgo(180), recruiterIds: ["u6"] },
  ];

  const campaigns: Campaign[] = [
    { id: "camp1", organisationId: "org1", name: "Digital Government Initiative 2025", description: "Nationwide recruitment drive for digital transformation roles.", jobIds: ["v1", "v2", "v3"], budget: 500000, spent: 120000, startDate: daysAgo(30), endDate: daysAgo(60), status: "active", applicationsCount: 156 },
    { id: "camp2", organisationId: "org2", name: "Q2 Engineering Hiring", description: "Expanding our engineering team for the next generation.", jobIds: ["v4", "v5", "v6"], budget: 300000, spent: 85000, startDate: daysAgo(25), endDate: daysAgo(40), status: "active", applicationsCount: 98 },
  ];

  return { users, profiles, organisations, campaigns };
}