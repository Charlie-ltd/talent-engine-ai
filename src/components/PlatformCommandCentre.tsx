import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, ShieldCheck, Building, Users, CreditCard, Ticket, Clock, Warning, Check, X, Eye, Key, Gavel, ChartBar, Archive, MagnifyingGlass, Bell, Lock, User, DotsThreeVertical, Plus, Briefcase } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { getState, subscribe, getAllOrganisations, approveOrganisation, getAllTickets, assignTicket, resolveTicket, getAuditLogs, getFraudFlags, resolveFraudFlag, addNotification, getPolicies } from "@/data/mockDatabase";
import { PLATFORM_STATS, SUBSCRIPTION_PLANS } from "@/constants";

function StatCard({ label, value, icon, color }: { label: string; value: string | number; icon: React.ReactNode; color: string }) {
  return (
    <Card>
      <CardContent className="p-4 flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 ${color}`}>{icon}</div>
        <div>
          <div className="text-xl font-bold text-slate-900 dark:text-white">{typeof value === "number" ? value.toLocaleString() : value}</div>
          <div className="text-xs text-slate-500">{label}</div>
        </div>
      </CardContent>
    </Card>
  );
}

function OrganisationQueue() {
  const orgs = getAllOrganisations().filter((o) => !o.verified);
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">              <Building className="h-4 w-4 text-[#1E3A8A]" /> Organisation Verification Queue</CardTitle>
      </CardHeader>
      <CardContent>
        {orgs.length === 0 ? (
          <div className="text-center py-6 text-sm text-slate-400">All organisations verified</div>
        ) : (
          <ScrollArea className="h-[250px]">
            <div className="space-y-2">
              {orgs.map((o) => (
                <div key={o.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-slate-900 dark:text-white">{o.name}</div>
                    <div className="text-xs text-slate-500">{o.type} &middot; {o.domain}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <Badge className="text-[10px] h-5 bg-amber-100 text-amber-700">Pending</Badge>
                    <Button size="sm" className="h-7 text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => { approveOrganisation(o.id); addNotification({ title: "Org Approved", message: `${o.name} verified`, type: "success" }); }}>
                      <Check className="h-3 w-3 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 text-[10px]"><X className="h-3 w-3" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

function TicketManager() {
  const tickets = getAllTickets();
  const [filter, setFilter] = useState<string>("all");
  const filtered = filter === "all" ? tickets : tickets.filter((t) => t.status === filter);
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2"><Ticket className="h-4 w-4 text-[#1E3A8A]" /> Support Tickets</CardTitle>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="h-7 w-28 text-xs"><SelectValue placeholder="Filter" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all" className="text-xs">All</SelectItem>
              <SelectItem value="open" className="text-xs">Open</SelectItem>
              <SelectItem value="assigned" className="text-xs">Assigned</SelectItem>
              <SelectItem value="resolved" className="text-xs">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {filtered.length === 0 ? (
          <div className="text-center py-6 text-sm text-slate-400">No tickets found</div>
        ) : (
          <ScrollArea className="h-[280px]">
            <div className="space-y-2">
              {filtered.map((t) => (
                <div key={t.id} className="p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{t.subject}</span>
                    <Badge className={`text-[10px] h-5 ${t.priority === "critical" ? "bg-red-100 text-red-700" : t.priority === "high" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{t.priority}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{t.description.slice(0, 80)}...</p>
                  <div className="flex items-center gap-2">
                    <Badge className={`text-[10px] h-5 ${t.status === "open" ? "bg-blue-100 text-blue-700" : t.status === "assigned" ? "bg-purple-100 text-purple-700" : "bg-emerald-100 text-emerald-700"}`}>{t.status}</Badge>
                    {t.status !== "resolved" && (
                      <Button size="sm" variant="outline" className="h-6 text-[10px] ml-auto" onClick={() => { resolveTicket(t.id); addNotification({ title: "Ticket Resolved", message: t.subject, type: "success" }); }}>
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}

function BillingManager() {
  const [open, setOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("professional");
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><CreditCard className="h-4 w-4 text-[#1E3A8A]" /> Billing &amp; Subscriptions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {SUBSCRIPTION_PLANS.slice(0, 3).map((plan) => (
            <div key={plan.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-sm font-medium text-slate-900 dark:text-white">{plan.name}</div>
                <div className="text-xs text-slate-500">${plan.price}/mo &middot; {plan.maxVacancies} vacancies</div>
              </div>
              <Badge className={`text-[10px] h-5 ${plan.aiFeatures ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{plan.aiFeatures ? "AI Ready" : "Basic"}</Badge>
            </div>
          ))}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="w-full gap-1.5 text-xs"><Plus className="h-3 w-3" /> Upgrade Plan</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upgrade Subscription</DialogTitle>
                <DialogDescription>Select a new plan for your organisation.</DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <Label>Select Plan</Label>
                <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {SUBSCRIPTION_PLANS.map((p) => (
                      <SelectItem key={p.id} value={p.id}>{p.name} &mdash; ${p.price}/mo</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-slate-500">Flutterwave payment integration will process the transaction.</p>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                <Button className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90" onClick={() => { addNotification({ title: "Plan Upgraded", message: `Switched to ${selectedPlan} plan`, type: "success" }); setOpen(false); }}>
                  Upgrade Now
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}

function SecurityAudit() {
  const logs = getAuditLogs().slice(0, 15);
  const flags = getFraudFlags();
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><Shield className="h-4 w-4 text-[#1E3A8A]" /> Security &amp; Audit Log</CardTitle>
      </CardHeader>
      <CardContent>
        {flags.length > 0 && (
          <div className="mb-3 space-y-2">
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center gap-1"><Warning className="h-3 w-3 text-red-500" /> Active Fraud Flags ({flags.length})</div>
            {flags.map((f) => (
              <div key={f.id} className="flex items-center justify-between p-2 rounded-md border border-red-100 dark:border-red-900/50 bg-red-50/50 dark:bg-red-950/20">
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-900 dark:text-white">{f.flagType.replace(/_/g, " ")}</div>
                  <div className="text-[10px] text-slate-500">{f.description.slice(0, 60)}</div>
                </div>
                <Button size="sm" variant="outline" className="h-6 text-[10px] shrink-0 ml-2" onClick={() => { resolveFraudFlag(f.id); addNotification({ title: "Flag Resolved", message: "Fraud flag cleared", type: "success" }); }}>
                  <Check className="h-3 w-3 mr-1" /> Resolve
                </Button>
              </div>
            ))}
          </div>
        )}
        <ScrollArea className="h-[200px]">
          <div className="space-y-1">
            {logs.map((l) => (
              <div key={l.id} className="flex items-start gap-2 p-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <div className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${l.severity === "critical" ? "bg-red-500" : l.severity === "warning" ? "bg-amber-500" : "bg-slate-300"}`} />
                <div className="min-w-0">
                  <div className="text-xs text-slate-700 dark:text-slate-300">{l.action}</div>
                  <div className="text-[10px] text-slate-400">{l.details.slice(0, 60)}</div>
                  <div className="text-[9px] text-slate-400 mt-0.5">{new Date(l.timestamp).toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

function AIFairnessMonitor() {
  const recommendations = getState().aiRecommendations;
  const avgScore = recommendations.length > 0 ? Math.round(recommendations.reduce((s, r) => s + r.matchScore, 0) / recommendations.length) : 0;
  const biasFlags = recommendations.filter((r) => r.biasFlags.length > 0).length;
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2"><Gavel className="h-4 w-4 text-[#D97706]" /> AI Fairness Monitor</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
            <div className="text-lg font-bold text-slate-900 dark:text-white">{avgScore}%</div>
            <div className="text-[10px] text-slate-500">Avg Match Score</div>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
            <div className="text-lg font-bold text-[#D97706]">{biasFlags}</div>
            <div className="text-[10px] text-slate-500">Bias Flags</div>
          </div>
        </div>
        <div className="space-y-2">
          {recommendations.filter((r) => r.biasFlags.length > 0).slice(0, 3).map((r) => (
            <div key={r.id} className="p-2 rounded-md border border-amber-100 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20">
              <div className="text-[10px] text-amber-700 dark:text-amber-400 font-medium">{r.biasFlags.join(", ")}</div>
              <div className="text-[9px] text-slate-500 mt-0.5">Application: {r.applicationId}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 p-2 rounded-md bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50">
          <div className="text-[10px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> AI decisions are non-binding &mdash; human review always required</div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PlatformCommandCentre() {
  const [localState, setLocalState] = useState(getState());
  const [activeTab, setActiveTab] = useState("overview");
  useEffect(() => { const unsub = subscribe(() => setLocalState(getState())); return unsub; }, []);

  return (
    <div className="p-4 lg:p-6 max-w-[1600px] mx-auto">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Platform Command Centre</h1>
        <p className="text-sm text-slate-500 mt-1">Governance, security, and platform oversight</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <StatCard label="Total Applicants" value={PLATFORM_STATS.totalApplicants} icon={<Users className="h-4 w-4" />} color="text-[#1E3A8A]" />
        <StatCard label="Active Vacancies" value={PLATFORM_STATS.activeVacancies} icon={<Briefcase className="h-4 w-4" />} color="text-emerald-500" />
        <StatCard label="Monthly Revenue" value={`$${PLATFORM_STATS.monthlyRevenue.toLocaleString()}`} icon={<CreditCard className="h-4 w-4" />} color="text-[#D97706]" />
        <StatCard label="System Health" value={`${PLATFORM_STATS.systemHealth}%`} icon={<ShieldCheck className="h-4 w-4" />} color="text-[#2563EB]" />
      </motion.div>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-4">
          <TabsTrigger value="overview" className="gap-2"><ChartBar className="h-4 w-4" /> Overview</TabsTrigger>
          <TabsTrigger value="organisations" className="gap-2"><Building className="h-4 w-4" /> Organisations</TabsTrigger>
          <TabsTrigger value="billing" className="gap-2"><CreditCard className="h-4 w-4" /> Billing</TabsTrigger>
          <TabsTrigger value="security" className="gap-2"><Lock className="h-4 w-4" /> Security</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              <OrganisationQueue />
              <TicketManager />
            </div>
            <div className="space-y-4">
              <AIFairnessMonitor />
              <BillingManager />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="organisations" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <OrganisationQueue />
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">              <Building className="h-4 w-4 text-[#1E3A8A]" /> Verified Organisations</CardTitle>
                </CardHeader>
                <CardContent>
                  {getAllOrganisations().filter((o) => o.verified).length === 0 ? (
                    <div className="text-center py-6 text-sm text-slate-400">No verified organisations</div>
                  ) : (
                    <ScrollArea className="h-[200px]">
                      <div className="space-y-2">
                        {getAllOrganisations().filter((o) => o.verified).map((o) => (
                          <div key={o.id} className="flex items-center justify-between p-2 rounded-md border border-slate-100 dark:border-slate-800">
                            <div>
                              <div className="text-xs font-medium text-slate-900 dark:text-white">{o.name}</div>
                              <div className="text-[10px] text-slate-500">{o.type}</div>
                            </div>
                            <Badge className="text-[10px] h-5 bg-emerald-100 text-emerald-700"><ShieldCheck className="h-3 w-3 mr-0.5" /> Verified</Badge>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="billing" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <BillingManager />
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2"><ChartBar className="h-4 w-4 text-[#1E3A8A]" /> Revenue Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-sm text-slate-400">Revenue charts and billing analytics would render here with Recharts integration.</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="security" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SecurityAudit />
            <AIFairnessMonitor />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}