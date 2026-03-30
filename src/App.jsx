import React from "react";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import { ThemeProvider, ToastProvider } from "./context";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import Roadmap from "./pages/Roadmap";
import Learning from "./pages/Learning";
import About from "./pages/About";
import Forum from "./pages/Forum";
import Documentaries from "./pages/Documentaries";
import NotFound from "./pages/NotFound";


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
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
