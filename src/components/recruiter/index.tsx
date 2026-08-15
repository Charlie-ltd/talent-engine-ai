import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Shield, Briefcase, Megaphone, Robot, Check, Eye, ArrowRight, Warning, SlidersHorizontal, Star, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getState, subscribe, getApplicationsForVacancy, getCredentialsForApplicant, updateApplicationStage, addNotification, getAIRecommendations, getCampaignsForOrg, getOrganisationForRecruiter, getVacanciesForOrg, getVacancies } from "@/data/mockDatabase";
import { WORKFLOW_STAGES, DEFAULT_SCORING_RUBRIC } from "@/constants";
import type { RecruitmentStage, Application, JobVacancy, ScoringRubric } from "@/types";

const stageOrder: RecruitmentStage[] = ["applied","eligibility","credential_verification","assessment","interview","shortlisted","final_review","decision"];

function CandidatePipeline({ vacancy, applications }: { vacancy: JobVacancy; applications: Application[] }) {
  const [activeStage, setActiveStage] = useState<RecruitmentStage>("applied");
  const candidates = applications.filter((a) => a.stage === activeStage);
  const stageDef = WORKFLOW_STAGES.find((s) => s.key === activeStage);
  const advanceStage = (appId: string) => {
    const idx = stageOrder.indexOf(activeStage);
    if (idx < stageOrder.length - 1) {
      updateApplicationStage(appId, stageOrder[idx + 1]);
      addNotification({ title: "Candidate Advanced", message: `Moved to ${stageOrder[idx + 1]} stage`, type: "success" });
    }
  };
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2"><Users className="h-4 w-4 text-[#1E3A8A]" /> Candidate Pipeline &mdash; {vacancy.title}</CardTitle>
          <Badge className={stageDef?.color || ""}>{stageDef?.label}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-1 mb-4 overflow-x-auto pb-1">
          {stageOrder.map((stage) => {
            const s = WORKFLOW_STAGES.find((w) => w.key === stage);
            const count = applications.filter((a) => a.stage === stage).length;
            return (
              <button key={stage} onClick={() => setActiveStage(stage)}
                className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeStage === stage ? "bg-[#1E3A8A] text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"}`}>
                {s?.label} ({count})
              </button>
            );
          })}
        </div>
        <ScrollArea className="h-[300px]">
          {candidates.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-400">No candidates at this stage</div>
          ) : (
            <div className="space-y-2">
              {candidates.map((app) => {
                const user = getState().users.find((u) => u.id === app.applicantId);
                const profile = getState().profiles.find((p) => p.userId === app.applicantId);
                const initials = user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase() || "?";
                const canAdvance = stageOrder.indexOf(activeStage) < stageOrder.length - 1;
                return (
                  <motion.div key={app.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarFallback className="text-[10px] bg-[#1E3A8A] text-white">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-white">{user?.name}</div>
                      <div className="text-xs text-slate-500">{profile?.headline}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-slate-400">Score: {app.weightedScore || "—"}</span>
                        {app.aiMatchScore && <span className="text-[10px] text-[#D97706]">AI: {app.aiMatchScore}%</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button variant="ghost" size="icon" className="h-7 w-7" title="View details"><Eye className="h-3.5 w-3.5" /></Button>
                      {canAdvance && (
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-emerald-600" title="Advance" onClick={() => advanceStage(app.id)}>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function ScoringEngine({ vacancyId }: { vacancyId: string }) {
  const [weights, setWeights] = useState(DEFAULT_SCORING_RUBRIC);
  const total = Object.values(weights).reduce((a: number, b: number) => a + b, 0) as number;
  const fields = [
    { key: "eligibilityWeight" as const, label: "Eligibility" },
    { key: "qualificationsWeight" as const, label: "Qualifications" },
    { key: "experienceWeight" as const, label: "Experience" },
    { key: "credentialsWeight" as const, label: "Credentials" },
    { key: "assessmentWeight" as const, label: "Assessment" },
    { key: "interviewWeight" as const, label: "Interview" },
    { key: "skillsWeight" as const, label: "Skills" },
  ];
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><SlidersHorizontal className="h-4 w-4 text-[#1E3A8A]" /> Scoring Engine</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {fields.map((f) => (
            <div key={f.key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-600 dark:text-slate-400">{f.label}</span>
                <span className="text-xs font-medium text-slate-900 dark:text-white">{weights[f.key]}%</span>
              </div>
              <input type="range" min={0} max={40} value={weights[f.key]}
                onChange={(e) => setWeights({ ...weights, [f.key]: parseInt(e.target.value) })}
                className="w-full h-1.5 rounded-full appearance-none bg-slate-200 dark:bg-slate-700 accent-[#1E3A8A] cursor-pointer" />
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Total</span>
            <span className={`text-sm font-bold ${total === 100 ? "text-emerald-600" : "text-red-500"}`}>{total}%</span>
          </div>
          {total !== 100 && <p className="text-[10px] text-red-500">Weights must sum to 100%</p>}
          <Button size="sm" className="w-full bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 text-white mt-2" disabled={total !== 100}
            onClick={() => { addNotification({ title: "Scoring Updated", message: "Rubric weights saved", type: "success" }); }}>
            Save Rubric
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function CredentialAudit({ applications }: { applications: Application[] }) {
  const allCreds = applications.flatMap((a) =>
    getCredentialsForApplicant(a.applicantId).map((c) => ({ ...c, applicantName: getState().users.find((u) => u.id === a.applicantId)?.name || "Unknown" }))
  );
  const pending = allCreds.filter((c) => c.status === "pending");
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><Shield className="h-4 w-4 text-[#1E3A8A]" /> Credential Audit</CardTitle>
      </CardHeader>
      <CardContent>
        {pending.length === 0 ? (
          <div className="text-center py-6 text-sm text-slate-400">All credentials verified</div>
        ) : (
          <ScrollArea className="h-[200px]">
            <div className="space-y-2">
              {pending.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-2 rounded-md border border-slate-100 dark:border-slate-800">
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-900 dark:text-white truncate">{c.title}</div>
                    <div className="text-[10px] text-slate-500">{c.applicantName} &middot; {c.issuer}</div>
                  </div>
                  <Button size="sm" variant="outline" className="h-7 text-[10px] shrink-0 ml-2"
                    onClick={() => {
                      const user = getState().users.find((u) => u.id === getState().activeUserId);
                      if (user) { c.status = "verified"; c.verifiedBy = user.id; c.verifiedAt = new Date().toISOString(); addNotification({ title: "Credential Verified", message: `${c.title} verified`, type: "success" }); }
                    }}>
                    <Check className="h-3 w-3 mr-1" /> Verify
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

function VacancyCard({ vacancy }: { vacancy: JobVacancy }) {
  const fillPct = vacancy.vacancies > 0 ? Math.round((vacancy.filled / vacancy.vacancies) * 100) : 0;
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-xs"><Briefcase className="h-4 w-4 text-[#1E3A8A]" /> {vacancy.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-500">Filled: {vacancy.filled}/{vacancy.vacancies}</span>
          <span className={`text-xs font-medium ${fillPct >= 80 ? "text-[#D97706]" : "text-emerald-600"}`}>{fillPct}%</span>
        </div>
        <Progress value={fillPct} className={`h-2 ${fillPct >= 80 ? "bg-amber-100 [&>div]:bg-[#D97706]" : "bg-slate-100 [&>div]:bg-emerald-500"}`} />
        {vacancy.capacityWarning && (
          <div className="flex items-center gap-1.5 mt-2 text-[10px] text-[#D97706]"><Warning className="h-3 w-3" /> Capacity warning</div>
        )}
      </CardContent>
    </Card>
  );
}

function CampaignList({ orgId }: { orgId: string }) {
  const campaigns = getCampaignsForOrg(orgId);
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><Megaphone className="h-4 w-4 text-[#1E3A8A]" /> Campaigns</CardTitle>
      </CardHeader>
      <CardContent>
        {campaigns.length === 0 ? (
          <div className="text-center py-6 text-sm text-slate-400">No active campaigns</div>
        ) : (
          <div className="space-y-2">
            {campaigns.map((c) => (
              <div key={c.id} className="flex items-center justify-between p-2 rounded-md border border-slate-100 dark:border-slate-800">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-900 dark:text-white truncate">{c.name}</div>
                  <div className="text-[10px] text-slate-500">{c.applicationsCount} applications</div>
                </div>
                <Badge className={`text-[10px] h-5 shrink-0 ml-2 ${c.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{c.status}</Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function AIAssistant({ vacancyId }: { vacancyId: string }) {
  const recommendations = getAIRecommendations().filter((r) => {
    const app = getState().applications.find((a) => a.id === r.applicationId);
    return app?.vacancyId === vacancyId;
  });
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><Robot className="h-4 w-4 text-[#D97706]" /> AI Match &amp; CV Assistant</CardTitle>
      </CardHeader>
      <CardContent>
        {recommendations.length === 0 ? (
          <div className="text-center py-6 text-sm text-slate-400">No AI recommendations yet</div>
        ) : (
          <ScrollArea className="h-[200px]">
            <div className="space-y-2">
              {recommendations.map((r) => (
                <div key={r.id} className="p-2 rounded-md border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-slate-900 dark:text-white">Match: {r.matchScore}%</span>
                    <Badge className={`text-[10px] h-5 ${r.matchScore >= 80 ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                      {r.matchScore >= 80 ? "Strong" : "Partial"}
                    </Badge>
                  </div>
                  <p className="text-[10px] text-slate-500 mb-1">{r.explanation.slice(0, 80)}...</p>
                  <div className="flex flex-wrap gap-1">
                    {r.matchedSkills.slice(0, 3).map((s) => (
                      <span key={s} className="px-1.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/30 text-[9px] text-emerald-700 dark:text-emerald-400 rounded">{s}</span>
                    ))}
                  </div>
                  {r.biasFlags.length > 0 && (
                    <div className="flex items-center gap-1 mt-1 text-[9px] text-[#D97706]"><Warning className="h-2.5 w-2.5" /> Bias flag</div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

export function RecruiterCommandCentre() {
  const [localState, setLocalState] = useState(getState());
  const [activeTab, setActiveTab] = useState("pipeline");
  useEffect(() => { const unsub = subscribe(() => setLocalState(getState())); return unsub; }, []);

  const user = localState.users.find((u) => u.id === localState.activeUserId)!;
  const org = getOrganisationForRecruiter(user.id);
  const vacancies = org ? getVacanciesForOrg(org.id) : [];
  const applications = vacancies.flatMap((v) => getApplicationsForVacancy(v.id));
  const activeVacancy = vacancies[0];

  return (
    <div className="p-4 lg:p-6 max-w-[1600px] mx-auto">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Command Centre</h1>
        <p className="text-sm text-slate-500 mt-1">{org?.name || "Recruitment Dashboard"} &middot; {applications.length} total applications</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: "Active Vacancies", value: vacancies.filter((v) => v.status === "published").length, icon: <Briefcase className="h-4 w-4" />, color: "text-[#1E3A8A]" },
          { label: "Total Candidates", value: applications.length, icon: <Users className="h-4 w-4" />, color: "text-emerald-500" },
          { label: "Pending Review", value: applications.filter((a) => a.stage === "applied").length, icon: <Eye className="h-4 w-4" />, color: "text-[#D97706]" },
          { label: "AI Matches", value: applications.filter((a) => (a.aiMatchScore || 0) >= 80).length, icon: <Star className="h-4 w-4" />, color: "text-[#2563EB]" },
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
          <TabsTrigger value="pipeline" className="gap-2"><Users className="h-4 w-4" /> Pipeline</TabsTrigger>
          <TabsTrigger value="vacancies" className="gap-2"><Briefcase className="h-4 w-4" /> Vacancies</TabsTrigger>
          <TabsTrigger value="scoring" className="gap-2"><SlidersHorizontal className="h-4 w-4" /> Scoring</TabsTrigger>
          <TabsTrigger value="ai" className="gap-2"><Robot className="h-4 w-4" /> AI Insights</TabsTrigger>
        </TabsList>
        <TabsContent value="pipeline" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              {activeVacancy ? (
                <CandidatePipeline vacancy={activeVacancy} applications={applications} />
              ) : (
                <Card><CardContent className="p-8 text-center text-sm text-slate-400">No active vacancies</CardContent></Card>
              )}
            </div>
            <div className="space-y-4">
              <CredentialAudit applications={applications} />
              {activeVacancy && <AIAssistant vacancyId={activeVacancy.id} />}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="vacancies" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {vacancies.length === 0 ? (
              <Card className="lg:col-span-3"><CardContent className="p-8 text-center text-sm text-slate-400">No vacancies created yet</CardContent></Card>
            ) : (
              vacancies.map((v) => <VacancyCard key={v.id} vacancy={v} />)
            )}
            {org && <CampaignList orgId={org.id} />}
          </div>
        </TabsContent>
        <TabsContent value="scoring" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeVacancy ? (
              <ScoringEngine vacancyId={activeVacancy.id} />
            ) : (
              <Card><CardContent className="p-8 text-center text-sm text-slate-400">Select a vacancy to configure scoring</CardContent></Card>
            )}
          </div>
        </TabsContent>
        <TabsContent value="ai" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeVacancy && <AIAssistant vacancyId={activeVacancy.id} />}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}