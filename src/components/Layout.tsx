import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

export const TopBar: React.FC = () => {
    const location = useLocation();
    const [status, setStatus] = useState('Not Started');

    useEffect(() => {
        const updateStatus = () => {
            const storedTests = localStorage.getItem('jobTrackerTestStatus');
            const storedLinks = localStorage.getItem('jobTrackerProofLinks');

            let testsComplete = false;
            if (storedTests) {
                const statuses = JSON.parse(storedTests);
                const required = ['prefs', 'match', 'toggle', 'save', 'apply', 'statusPersist', 'statusFilter', 'digestScore', 'digestPersist', 'noErrors'];
                testsComplete = required.every(id => statuses[id]);
            }

            let linksComplete = false;
            if (storedLinks) {
                const links = JSON.parse(storedLinks);
                const isValid = (url: string | undefined): boolean => {
                    if (!url) return false;
                    try { new URL(url); return true; } catch { return false; }
                };
                linksComplete = isValid(links.lovable) && isValid(links.github) && isValid(links.deployed);
            }

            if (testsComplete && linksComplete) {
                setStatus('Shipped');
            } else if (testsComplete || linksComplete) {
                setStatus('In Progress');
            } else {
                setStatus('Not Started');
            }
        };

        updateStatus();
        window.addEventListener('storage', updateStatus);
        return () => window.removeEventListener('storage', updateStatus);
    }, [location.pathname]);

    return (
        <header className="top-bar">
            <div className="top-bar-content">
                <Link to="/" className="project-name">KodNest Premium</Link>
                <nav className="nav-links flex gap-3">
                    <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>
                    <Link to="/saved" className={location.pathname === '/saved' ? 'active' : ''}>Saved Jobs</Link>
                    <Link to="/digest" className={location.pathname === '/digest' ? 'active' : ''}>Digest</Link>
                    <Link to="/settings" className={location.pathname === '/settings' ? 'active' : ''}>Settings</Link>
                    <Link to="/jt/proof" className={location.pathname === '/jt/proof' ? 'active' : ''}>Proof</Link>
                </nav>
                <div className={`status-badge ${status.toLowerCase().replace(' ', '-')}`}>{status}</div>
            </div>
        </header>
    );
};

export const ContextHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <section className="context-header">
        <div className="container">
            <h1>{title}</h1>
            <p className="subtitle">{subtitle}</p>
        </div>
    </section>
);

export const MainLayout: React.FC<{ children: React.ReactNode; secondary: React.ReactNode }> = ({ children, secondary }) => (
    <main className="main-layout container">
        <div className="primary-workspace">
            {children}
        </div>
        <aside className="secondary-panel">
            {secondary}
        </aside>
    </main>
);

export const ProofFooter: React.FC = () => (
    <footer className="proof-footer">
        <div className="container flex justify-between items-center">
            <div className="checklist flex gap-3">
                <label><input type="checkbox" disabled /> UI Built</label>
                <label><input type="checkbox" disabled /> Logic Working</label>
                <label><input type="checkbox" disabled /> Test Passed</label>
                <label><input type="checkbox" disabled /> Deployed</label>
            </div>
            <div className="footer-status">Awaiting Proof</div>
        </div>
    </footer>
);
