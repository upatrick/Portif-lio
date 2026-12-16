import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ErrorBoundary } from "react-error-boundary";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import Layout from "./components/Layout";
import SEO from "./components/SEO";
import Analytics from "./components/Analytics";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorFallback from "./components/ErrorFallback";
import Home from "./pages/Home";

const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));

export default function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <HelmetProvider>
        <SEO />
        <Analytics />
        <VercelAnalytics />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/projects/:slug"
              element={
                <Suspense fallback={<LoadingSpinner />}>
                  <ProjectDetails />
                </Suspense>
              }
            />
          </Routes>
        </Layout>
      </HelmetProvider>
    </ErrorBoundary>
  );
}
