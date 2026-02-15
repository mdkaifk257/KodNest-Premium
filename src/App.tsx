import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { TopBar, ContextHeader, MainLayout, ProofFooter } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { SavedJobs } from './pages/SavedJobs';
import { Settings } from './pages/Settings';
import { Digest } from './pages/Digest.tsx';
import { Button, Card, TextArea } from './components/UI';

import { TestChecklist } from './pages/TestChecklist';
import { Ship } from './pages/Ship';
import { Proof } from './pages/Proof';

function App() {
  const isTestingComplete = () => {
    const stored = localStorage.getItem('jobTrackerTestStatus');
    if (!stored) return false;
    const statuses = JSON.parse(stored);
    const required = [
      'prefs', 'match', 'toggle', 'save', 'apply',
      'statusPersist', 'statusFilter', 'digestScore', 'digestPersist', 'noErrors'
    ];
    return required.every(id => statuses[id]);
  };

  return (
    <Router>
      <div className="kodnest-app">
        <TopBar />

        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={
            <>
              <ContextHeader
                title="Job Discovery"
                subtitle="Highly tailored tech opportunities in India's top companies."
              />
              <MainLayout
                secondary={<SecondaryPanelContent />}
              >
                <Dashboard />
              </MainLayout>
            </>
          } />
          <Route path="/saved" element={
            <>
              <ContextHeader
                title="Saved Collection"
                subtitle="Manage your intentional career choices in one place."
              />
              <MainLayout
                secondary={<SecondaryPanelContent />}
              >
                <SavedJobs />
              </MainLayout>
            </>
          } />
          <Route path="/digest" element={
            <>
              <ContextHeader
                title="Daily Digest"
                subtitle="Your simulated 9AM curation of high-match opportunities."
              />
              <MainLayout
                secondary={<SecondaryPanelContent />}
              >
                <Digest />
              </MainLayout>
            </>
          } />
          <Route path="/settings" element={
            <>
              <ContextHeader
                title="Preferences"
                subtitle="Configure your target roles to activate intelligent matching."
              />
              <MainLayout
                secondary={<SecondaryPanelContent />}
              >
                <Settings />
              </MainLayout>
            </>
          } />
          <Route path="/jt/07-test" element={
            <>
              <ContextHeader
                title="Internal Verification"
                subtitle="Complete the 10-point inspection before final shipping."
              />
              <MainLayout
                secondary={<SecondaryPanelContent />}
              >
                <TestChecklist />
              </MainLayout>
            </>
          } />
          <Route path="/jt/08-ship" element={
            isTestingComplete() ? (
              <>
                <ContextHeader
                  title="Shipment Readiness"
                  subtitle="Your application has passed all internal quality gates."
                />
                <MainLayout
                  secondary={<SecondaryPanelContent />}
                >
                  <Ship />
                </MainLayout>
              </>
            ) : (
              <Navigate to="/jt/07-test" />
            )
          } />
          <Route path="/jt/proof" element={
            <>
              <ContextHeader
                title="Proof of Work"
                subtitle="Verification summary and final artifact submission."
              />
              <MainLayout
                secondary={<SecondaryPanelContent />}
              >
                <Proof />
              </MainLayout>
            </>
          } />
        </Routes>

        <ProofFooter />

        <style>{`
          .mb-1 { margin-bottom: var(--space-1); }
          .mb-2 { margin-bottom: var(--space-2); }
          .mb-3 { margin-bottom: var(--space-3); }
          .mb-4 { margin-bottom: var(--space-4); }
          .mb-5 { margin-bottom: var(--space-5); }
          .mt-2 { margin-top: var(--space-2); }
          .flex-1 { flex: 1; }
          .text-muted { color: rgba(17, 17, 17, 0.6); }
          .font-bold { font-weight: 600; }
        `}</style>
      </div>
    </Router>
  );
}

const SecondaryPanelContent = () => (
  <div className="flex flex-col gap-3">
    <h3 className="serif">Active Track</h3>
    <p className="font-sm text-muted">You are currently in Discovery phase. Select a job to view more details or start an application.</p>

    <Card title="Quick Prompt">
      <TextArea
        readOnly
        value="Explain why this job is a good fit for a Fresher React Developer..."
      />
      <div className="flex gap-1 mt-2">
        <Button variant="secondary" className="flex-1">Copy</Button>
        <Button variant="primary" className="flex-1">Generate</Button>
      </div>
    </Card>

    <div className="flex flex-col gap-2">
      <Button variant="secondary">Add to Tracker</Button>
      <Button variant="secondary">Mark as Applied</Button>
    </div>
  </div>
);

export default App;
