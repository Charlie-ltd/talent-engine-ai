import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SquaresFour, Briefcase, Shield, User, FileText, Robot, GraduationCap, Warning, X, Check, MagnifyingGlass, Plus } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getState, subscribe, getApplicantProfile, getVacancies, getApplicationsForUser, applyToVacancy, getAttemptsForUser, getCredentialsForApplicant, getAppealsForApplicant, submitAppeal, addNotification } from "../data/mockDatabase";
import { WORKFLOW_STAGES, VERIFICATION_BADGES } from "../constants";
import type { JobVacancy, Application, RecruitmentStage, ApplicantProfile } from "../types";

const stageOrder: RecruitmentStage[] = ["applied", "eligibility", "credential_verification", "assessment", "interview", "shortlisted", "final_review", "decision"];

function ProfileCompletion({ profile }: { profile: ApplicantProfile }) {
  const sections = [
    { label: "Education", done: profile.education.length > 0 },
    { label: "Experience", done: profile.experience.length > 0 },
    { label: "Certifications", done: profile.certifications.length > 0 },
    { label: "Skills", done: profile.skills.length > 0 },
    { label: "Languages", done: profile.languages.length > 0 },
    { label: "Documents", done: profile.documents.length > 0 },
  ];
  const completed = sections.filter((s) => s.done).length;
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><User className="h-4 w-4 text-[#1E3A8A]" /> Profile Completion</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="relative flex h-14 w-14 items-center justify-center">
            <svg className="h-14 w-14 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e2e8f0" strokeWidth="2.5" />
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#1E3A8A" strokeWidth="2.5" strokeDasharray={`${profile.profileCompletion} 100`} strokeLinecap="round" />
            </svg>
            <span className="absolute text-sm font-bold text-[#1E3A8A]">{profile.profileCompletion}%</span>
          </div>
          <div className="text-xs text-slate-500">{completed}/{sections.length} sections complete</div>
        </div>
        <div className="space-y-1.5">
          {sections.map((s) => (
            <div key={s.label} className="flex items-center gap-2 text-xs">
              {s.done ? <Check className="h-3 w-3 text-emerald-500" /> : <X className="h-3 w-3 text-slate-300" />}
              <span className={s.done ? "text-slate-700 dark:text-slate-300" : "text-slate-400"}>{s.label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function JobMarket({ vacancies, applications }: { vacancies: JobVacancy[]; applications: Application[] }) {
  const [search, setSearch] = useState("");
  const appliedIds = new Set(applications.map((a) => a.vacancyId));
  const filtered = vacancies.filter((v) => v.status === "published" && !appliedIds.has(v.id) && (v.title.toLowerCase().includes(search.toLowerCase()) || v.department.toLowerCase().includes(search.toLowerCase()) || v.location.toLowerCase().includes(search.toLowerCase())));
  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2"><Briefcase className="h-4 w-4 text-[#1E3A8A]" /> Job Marketplace</CardTitle>
          <div className="relative">
            <MagnifyingGlass className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input type="text" placeholder="Search jobs..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-8 w-40 rounded-md border border-slate-200 dark:border-slate-700 bg-transparent pl-7 pr-3 text-xs outline-none focus:border-[#1E3A8A]" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[280px]">
          <div className="space-y-2">
            {filtered.length === 0 ? (
              <div className="text-center py-8 text-sm text-slate-400">{search ? "No matching jobs found" : "No new jobs available"}</div>
            ) : (
              filtered.map((job) => (
                <motion.div key={job.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-900 dark:text-white truncate">{job.title}</span>
                      <Badge variant="outline" className="text-[10px] h-5">{job.type}</Badge>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{job.department} &middot; {job.location} &middot; {job.remotePolicy}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{job.salaryMin.toLocaleString()} - {job.salaryMax.toLocaleString()} {job.currency}</div>
                  </div>
                  <Button size="sm" className="ml-3 shrink-0 bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white" onClick={() => {
                    const user = getState().users.find(u => u.id === getState().activeUserId)!;
                    applyToVacancy(job.id, user.id);
                    addNotification({ title: "Application Submitted", message: `Applied for ${job.title}`, type: "success" });
                  }}>Apply</Button>
                </motion.div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function AppTracker({ applications, vacancies }: { applications: Application[]; vacancies: JobVacancy[] }) {
  const getVacancyTitle = (id: string) => vacancies.find((v) => v.id === id)?.title || "Unknown";
  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><FileText className="h-4 w-4 text-[#1E3A8A]" /> My Applications</CardTitle>
      </CardHeader>
      <CardContent>
        {applications.length === 0 ? (
          <div className="text-center py-8 text-sm text-slate-400">No applications yet</div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => {
              const stageDef = WORKFLOW_STAGES.find((s) => s.key === app.stage);
              const stageIdx = stageOrder.indexOf(app.stage);
              return (
                <motion.div key={app.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{getVacancyTitle(app.vacancyId)}</span>
                      <div className="text-xs text-slate-500 mt-0.5">Score: {app.weightedScore || "—"} | AI Match: {app.aiMatchScore || "—"}%</div>
                    </div>
                    <Badge className={stageDef?.color || ""}>{stageDef?.label || app.stage}</Badge>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    {stageOrder.map((stage, i) => (
                      <div key={stage} className="flex-1 flex flex-col items-center">
                        <div className={`h-2 w-full rounded-full transition-colors ${i < stageIdx ? "bg-emerald-400" : i === stageIdx ? "bg-[#1E3A8A]" : "bg-slate-100 dark:bg-slate-800"}`} />
                        <span className={`text-[9px] mt-1 ${i <= stageIdx ? "text-slate-600 dark:text-slate-400" : "text-slate-300 dark:text-slate-600"}`}>
                          {stage === "credential_verification" ? "Verify" : stage === "final_review" ? "Review" : stage.charAt(0).toUpperCase() + stage.slice(1, 3)}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CredVault({ userId }: { userId: string }) {
  const credentials = getCredentialsForApplicant(userId);
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><Shield className="h-4 w-4 text-[#1E3A8A]" /> Credentials Vault</CardTitle>
      </CardHeader>
      <CardContent>
        {credentials.length === 0 ? (
          <div className="text-center py-6 text-sm text-slate-400">No credentials uploaded</div>
        ) : (
          <div className="space-y-2">
            {credentials.map((c) => {
              const badge = VERIFICATION_BADGES[c.status];
              return (
                <div key={c.id} className="flex items-center justify-between p-2 rounded-md border border-slate-100 dark:border-slate-800">
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-900 dark:text-white truncate">{c.title}</div>
                    <div className="text-[10px] text-slate-500">{c.issuer}</div>
                  </div>
                  <Badge className={`${badge?.color} text-[10px] h-5 shrink-0 ml-2`}>{badge?.label}</Badge>
                </div>
              );
            })}
          </div>
        )}
        <Button variant="outline" size="sm" className="w-full mt-3 gap-1.5 text-xs"><Plus className="h-3 w-3" /> Upload Document</Button>
      </CardContent>
    </Card>
  );
}

function AssessCard({ userId }: { userId: string }) {
  const attempts = getAttemptsForUser(userId);
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><GraduationCap className="h-4 w-4 text-[#1E3A8A]" /> Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        {attempts.length === 0 ? (
          <div className="text-center py-6 text-sm text-slate-400">No assessments pending</div>
        ) : (
          <div className="space-y-2">
            {attempts.map((a) => (
              <div key={a.id} className="flex items-center justify-between p-2 rounded-md border border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-xs font-medium text-slate-900 dark:text-white">Score: {a.score ?? "—"}/{a.maxScore}</div>
                  <Badge className={`text-[10px] h-5 mt-1 ${a.status === "graded" ? "bg-emerald-100 text-emerald-700" : a.status === "in_progress" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{a.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function AppealPanel({ userId }: { userId: string }) {
  const appeals = getAppealsForApplicant(userId);
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><Warning className="h-4 w-4 text-[#D97706]" /> Appeals</CardTitle>
      </CardHeader>
      <CardContent>
        {appeals.length === 0 ? (
          <div className="text-center py-6 text-sm text-slate-400">No appeals submitted</div>
        ) : (
          <div className="space-y-2">
            {appeals.map((a) => (
              <div key={a.id} className="p-2 rounded-md border border-slate-100 dark:border-slate-800">
                <div className="text-xs font-medium text-slate-900 dark:text-white">{a.reason.slice(0, 60)}...</div>
                <Badge className={`text-[10px] h-5 mt-1 ${a.status === "pending" ? "bg-amber-100 text-amber-700" : a.status === "upheld" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{a.status}</Badge>
              </div>
            ))}
          </div>
        )}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="w-full mt-3 gap-1.5 text-xs"><Plus className="h-3 w-3" /> Submit Appeal</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Submit an Appeal</DialogTitle>
              <DialogDescription>Provide your reason for appeal and any supporting evidence.</DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <Label>Reason for Appeal</Label>
              <Textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Describe why you are appealing..." className="min-h-[100px]" />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90" onClick={() => {
                if (reason.trim()) {
                  submitAppeal("d1", userId, reason, []);
                  addNotification({ title: "Appeal Submitted", message: "Your appeal has been received", type: "info" });
                  setOpen(false);
                  setReason("");
                }
              }}>Submit Appeal</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}

export default function ApplicantDashboard() {
  const [localState, setLocalState] = useState(getState());
  const [activeTab, setActiveTab] = useState("overview");
  useEffect(() => { const unsub = subscribe(() => setLocalState(getState())); return unsub; }, []);

  const user = localState.users.find((u) => u.id === localState.activeUserId)!;
  const profile = getApplicantProfile(user.id)!;
  const vacancies = getVacancies();
  const applications = getApplicationsForUser(user.id);

  return (
    <div className="p-4 lg:p-6 max-w-[1600px] mx-auto">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="text-sm text-slate-500 mt-1">Here is your recruitment overview and next steps.</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Applications", value: applications.filter((a) => a.stage !== "decision").length, icon: <FileText className="h-4 w-4" />, color: "text-[#1E3A8A]" },
          { label: "Profile Score", value: `${profile.profileCompletion}%`, icon: <User className="h-4 w-4" />, color: "text-emerald-500" },
          { label: "AI Matches", value: applications.filter((a) => (a.aiMatchScore || 0) >= 80).length, icon: <Robot className="h-4 w-4" />, color: "text-[#D97706]" },
          { label: "Open Jobs", value: vacancies.filter((v) => v.status === "published").length, icon: <Briefcase className="h-4 w-4" />, color: "text-[#2563EB]" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 ${stat.color}`}>{stat.icon}</div>
              <div><div className="text-xl font-bold text-slate-900 dark:text-white">{stat.value}</div><div className="text-xs text-slate-500">{stat.label}</div></div>
            </CardContent>
          </Card>
        ))}
      </motion.div>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="overview" className="gap-2"><SquaresFour className="h-4 w-4" /> Overview</TabsTrigger>
          <TabsTrigger value="jobs" className="gap-2"><Briefcase className="h-4 w-4" /> Find Jobs</TabsTrigger>
          <TabsTrigger value="credentials" className="gap-2"><Shield className="h-4 w-4" /> Credentials</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="space-y-4">
              <ProfileCompletion profile={profile} />
              <CredVault userId={user.id} />
            </div>
            <div className="lg:col-span-2 space-y-4">
              <AppTracker applications={applications} vacancies={vacancies} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AssessCard userId={user.id} />
                <AppealPanel userId={user.id} />
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="jobs" className="mt-0">
          <JobMarket vacancies={vacancies} applications={applications} />
        </TabsContent>
        <TabsContent value="credentials" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <CredVault userId={user.id} />
            <AssessCard userId={user.id} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}