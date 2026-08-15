import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "sonner";
import Navigation from "@/components/Navigation";
import ApplicantDashboard from "@/components/ApplicantDashboard";
import { RecruiterCommandCentre } from "@/components/recruiter";
import PlatformCommandCentre from "@/components/PlatformCommandCentre";
import { getState, subscribe } from "@/data/mockDatabase";

const viewComponents: Record<string, React.ComponentType> = {
  dashboard: ApplicantDashboard,
  "command-centre": RecruiterCommandCentre,
  platform: PlatformCommandCentre,
};

function App() {
  const [state, setLocalState] = useState(getState());

  useEffect(() => {
    const unsub = subscribe(() => setLocalState(getState()));
    return unsub;
  }, []);

  const { activeView } = state;
  const ViewComponent = viewComponents[activeView] || ApplicantDashboard;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Toaster position="top-right" richColors closeButton />
      <Navigation />
      <main className="w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <ViewComponent />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;