import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SquaresFour,
  Briefcase,
  FileText,
  Shield,
  Users,
  Megaphone,
  SlidersHorizontal,
  CreditCard,
  Building,
  Bell,
  MagnifyingGlass,
  User,
  GearSix,
  SignOut,
  Sparkle,
  CaretDown,
  X,
  Check,
  SealCheck,
  Warning,
  DotsThreeVertical,
  List,
  GraduationCap,
  Code,
  Terminal,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ROLES, NAV_ITEMS, BRAND_NAME } from "../constants";
import { getState, setActiveRole, setActiveView, getCurrentUser, subscribe, markNotificationRead, clearNotifications } from "../data/mockDatabase";
import type { UserRole } from "../types";

const roleIcons: Record<UserRole, React.ReactNode> = {
  applicant: <User className="h-3.5 w-3.5" />,
  government: <Building className="h-3.5 w-3.5" />,
  private: <Briefcase className="h-3.5 w-3.5" />,
  super_admin: <Shield className="h-3.5 w-3.5" />,
};

const viewIcons: Record<string, React.ReactNode> = {
  dashboard: <SquaresFour className="h-4 w-4" />,
  "command-centre": <SquaresFour className="h-4 w-4" />,
  platform: <SquaresFour className="h-4 w-4" />,
  jobs: <Briefcase className="h-4 w-4" />,
  applications: <FileText className="h-4 w-4" />,
  "cv-builder": <FileText className="h-4 w-4" />,
  credentials: <Shield className="h-4 w-4" />,
  assessments: <GraduationCap className="h-4 w-4" />,
  vacancies: <Briefcase className="h-4 w-4" />,
  candidates: <Users className="h-4 w-4" />,
  campaigns: <Megaphone className="h-4 w-4" />,
  scoring: <SlidersHorizontal className="h-4 w-4" />,
  billing: <CreditCard className="h-4 w-4" />,
  reports: <Code className="h-4 w-4" />,
  organisations: <Building className="h-4 w-4" />,
  users: <Users className="h-4 w-4" />,
  security: <Shield className="h-4 w-4" />,
  audit: <List className="h-4 w-4" />,
};

export default function Navigation() {
  const [state, setLocalState] = useState(getState());
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const unsub = subscribe(() => setLocalState(getState()));
    return unsub;
  }, []);

  const { activeRole, activeView, notifications, users, activeUserId } = state;
  const currentUser = users.find((u) => u.id === activeUserId);
  const currentRole = ROLES.find((r) => r.value === activeRole);
  const navItems = NAV_ITEMS[activeRole] || [];
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleRoleSwitch = (role: UserRole) => {
    setActiveRole(role);
    setShowRoleMenu(false);
  };

  const handleViewChange = (view: string) => {
    setActiveView(view);
  };

  const initials = currentUser?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "?";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6 max-w-[1600px] mx-auto">
        {/* Left - Brand + Role Switcher */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); handleViewChange(navItems[0]?.view || "dashboard"); }}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1E3A8A] text-white text-sm font-bold">
              TB
            </div>
            <span className="hidden sm:inline font-semibold text-slate-900 dark:text-white text-lg tracking-tight">
              {BRAND_NAME}
            </span>
          </a>

          <Separator orientation="vertical" className="h-6 hidden sm:block" />

          {/* Role Switcher */}
          <div className="relative hidden sm:block">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-slate-200 dark:border-slate-700"
              onClick={() => setShowRoleMenu(!showRoleMenu)}
            >
              <span className={`flex h-2 w-2 rounded-full ${currentRole?.color}`} />
              {currentRole?.label}
              <CaretDown className="h-3 w-3 opacity-50" />
            </Button>
            <AnimatePresence>
              {showRoleMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="absolute top-full mt-1 left-0 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-1">
                    {ROLES.map((role) => (
                      <button
                        key={role.value}
                        onClick={() => handleRoleSwitch(role.value)}
                        className={`flex w-full items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                          activeRole === role.value
                            ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                            : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                        }`}
                      >
                        <span className={`flex h-2 w-2 rounded-full ${role.color}`} />
                        {roleIcons[role.value]}
                        {role.label}
                        {activeRole === role.value && <Check className="h-3.5 w-3.5 ml-auto text-[#1E3A8A]" />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center - Nav Items */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Button
              key={item.view}
              variant={activeView === item.view ? "secondary" : "ghost"}
              size="sm"
              className={`gap-2 text-sm ${
                activeView === item.view
                  ? "bg-slate-100 dark:bg-slate-800 text-[#1E3A8A] dark:text-[#60A5FA]"
                  : "text-slate-600 dark:text-slate-400"
              }`}
              onClick={() => handleViewChange(item.view)}
            >
              {viewIcons[item.view] || <SquaresFour className="h-4 w-4" />}
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Right - Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative hidden lg:block">
            <MagnifyingGlass className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-44 rounded-md border border-slate-200 dark:border-slate-700 bg-transparent pl-8 pr-3 text-sm outline-none focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] transition-colors"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setShowNotifPanel(!showNotifPanel)}
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D97706] text-[10px] font-bold text-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Button>
            <AnimatePresence>
              {showNotifPanel && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  className="absolute top-full mt-1 right-0 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-50"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</span>
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-slate-500" onClick={clearNotifications}>
                      Clear all
                    </Button>
                  </div>
                  <ScrollArea className="max-h-72">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-8 text-center text-sm text-slate-500">No notifications</div>
                    ) : (
                      notifications.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={`w-full text-left px-4 py-3 border-b border-slate-50 dark:border-slate-800/50 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                            !n.read ? "bg-blue-50/50 dark:bg-blue-950/20" : ""
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            {n.type === "warning" && <Warning className="h-4 w-4 text-[#D97706] mt-0.5 shrink-0" />}
                            {n.type === "success" && <Check className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />}
                            {n.type === "error" && <X className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />}
                            {n.type === "info" && <Sparkle className="h-4 w-4 text-[#1E3A8A] mt-0.5 shrink-0" />}
                            <div>
                              <div className="text-sm font-medium text-slate-900 dark:text-white">{n.title}</div>
                              <div className="text-xs text-slate-500 mt-0.5">{n.message}</div>
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </ScrollArea>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <Avatar className="h-7 w-7">
                <AvatarImage src={currentUser?.avatar} />
                <AvatarFallback className="text-[10px] bg-[#1E3A8A] text-white">{initials}</AvatarFallback>
              </Avatar>
              <span className="hidden lg:inline text-sm text-slate-700 dark:text-slate-300 max-w-[100px] truncate">
                {currentUser?.name}
              </span>
              <CaretDown className="h-3 w-3 opacity-50 hidden lg:block" />
            </Button>
            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  className="absolute top-full mt-1 right-0 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-50"
                >
                  <div className="p-1">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                      <div className="text-sm font-medium text-slate-900 dark:text-white">{currentUser?.name}</div>
                      <div className="text-xs text-slate-500">{currentUser?.email}</div>
                    </div>
                    <button className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <User className="h-4 w-4" />
                      Profile Settings
                    </button>
                    <button className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <GearSix className="h-4 w-4" />
                      Account Settings
                    </button>
                    <Separator className="my-1" />
                    <button className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                      <SignOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}