import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { ThemeProvider, ToastProvider } from "./context";
import Layout from "./components/layout/Layout";
import LoadingSpinner from "./components/common/LoadingSpinner";

// ⚡ Bolt: [performance improvement]
// What: Implement route-level code splitting using React.lazy
// Why: Prevent loading all page components in the initial bundle, improving initial load time
// Impact: Reduces main JS bundle size and speeds up time-to-interactive
const Home = lazy(() => import("./pages/Home"));
const Programs = lazy(() => import("./pages/Programs"));
const Roadmap = lazy(() => import("./pages/Roadmap"));
const Learning = lazy(() => import("./pages/Learning"));
const About = lazy(() => import("./pages/About"));
const Forum = lazy(() => import("./pages/Forum"));
const Documentaries = lazy(() => import("./pages/Documentaries"));
const NotFound = lazy(() => import("./pages/NotFound"));


// Add Font Awesome icons to library
library.add(fas, fab);

// Wrapper for pages that use the Main Layout (Navbar + Footer)
const MainLayoutWrapper = () => (
  <Layout>
    <Outlet />
  </Layout>
);

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Router
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Suspense fallback={<div className="h-screen flex items-center justify-center"><LoadingSpinner size="xl" /></div>}>
            <Routes>
              {/* Main Layout Routes */}
              <Route element={<MainLayoutWrapper />}>
                <Route path="/" element={<Home />} />
                <Route path="/programs" element={<Programs />} />
                <Route path="/roadmap" element={<Roadmap />} />
                <Route path="/roadmap/:id" element={<Roadmap />} />
                <Route path="/about" element={<About />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/forum/discussions" element={<Forum />} />
                <Route path="/documentaries" element={<Documentaries />} />

              </Route>

              {/* Focus Mode Routes (No Standard Navbar/Footer) */}
              <Route path="/roadmap/:id/learn" element={<Learning />} />

              {/* Catch all route for 404 */}
              <Route path="*" element={<MainLayoutWrapper><NotFound /></MainLayoutWrapper>} />
            </Routes>
          </Suspense>
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
