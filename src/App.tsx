import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import { RouteLoader } from "@/components/RouteLoader";

const Landing = lazy(() => import("@/pages/Landing"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const AppLayout = lazy(() => import("@/components/app/AppLayout"));
const Dashboard = lazy(() => import("@/pages/app/Dashboard"));
const Clients = lazy(() => import("@/pages/app/Clients"));
const ClientForm = lazy(() => import("@/pages/app/ClientForm"));
const Leads = lazy(() => import("@/pages/app/Leads"));
const Settings = lazy(() => import("@/pages/app/Settings"));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="clients" element={<Clients />} />
            <Route path="clients/new" element={<ClientForm />} />
            <Route path="leads" element={<Leads />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
