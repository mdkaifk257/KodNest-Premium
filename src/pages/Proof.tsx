import { useState, useEffect } from 'react';
import { Button, Card } from '../components/UI';
import { CheckCircle, Copy, Check, ShieldCheck, AlertCircle } from 'lucide-react';

const COMPLETION_STEPS = [
    { name: 'Core UI & Layout', status: 'Completed' },
    { name: 'Interactive Dashboard', status: 'Completed' },
    { name: 'Advanced Filter System', status: 'Completed' },
    { name: 'Preference Engine', status: 'Completed' },
    { name: 'Match Score Algorithm', status: 'Completed' },
    { name: 'Daily Digest Engine', status: 'Completed' },
    { name: 'Job Status Tracker', status: 'Completed' },
    { name: 'Test Checklist System', status: 'Completed' }
];

export const Proof = () => {
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });
    const [copied, setCopied] = useState(false);
    const [isTestComplete, setIsTestComplete] = useState(false);

    useEffect(() => {
        // Load links
        const storedLinks = localStorage.getItem('jobTrackerProofLinks');
        if (storedLinks) setLinks(JSON.parse(storedLinks));

        // Load test status
        const storedTests = localStorage.getItem('jobTrackerTestStatus');
        if (storedTests) {
            const statuses = JSON.parse(storedTests);
            const required = ['prefs', 'match', 'toggle', 'save', 'apply', 'statusPersist', 'statusFilter', 'digestScore', 'digestPersist', 'noErrors'];
            setIsTestComplete(required.every(id => statuses[id]));
        }
    }, []);

    const handleLinkChange = (key: string, value: string) => {
        const newLinks = { ...links, [key]: value };
        setLinks(newLinks);
        localStorage.setItem('jobTrackerProofLinks', JSON.stringify(newLinks));
    };

    const isValidUrl = (url: string) => {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    };

    const linksComplete = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);
    const isShipped = linksComplete && isTestComplete;

    const shipStatus = isShipped ? 'Shipped' : (linksComplete || isTestComplete ? 'In Progress' : 'Not Started');

    const handleCopy = () => {
        const text = `Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.deployed}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced`;

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="proof-page">
            <div className="mb-5">
                <h2 className="serif mb-1">Project 1 — Job Notification Tracker</h2>
                <div className="flex items-center gap-2">
                    <span className={`status-pill ${shipStatus.toLowerCase().replace(' ', '-')}`}>
                        {shipStatus}
                    </span>
                    {isShipped && <span className="text-success text-xs font-bold">Project 1 Shipped Successfully.</span>}
                </div>
            </div>

            <div className="grid-proof">
                <div className="proof-main">
                    <Card title="Step Completion Summary" className="mb-4">
                        <div className="steps-list">
                            {COMPLETION_STEPS.map((step, i) => (
                                <div key={i} className="step-item flex justify-between items-center py-2 border-bottom">
                                    <span className="text-sm">{step.name}</span>
                                    <span className="text-xxs font-bold text-success uppercase tracking-wider">{step.status}</span>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card title="Artifact Collection" className="mb-4">
                        <div className="flex flex-col gap-4">
                            <div className="input-group">
                                <label className="text-xs font-bold mb-1 block">Lovable Project Link</label>
                                <input
                                    type="text"
                                    className={`proof-input ${links.lovable && !isValidUrl(links.lovable) ? 'error' : ''}`}
                                    placeholder="https://lovable.dev/projects/..."
                                    value={links.lovable}
                                    onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                />
                            </div>
                            <div className="input-group">
                                <label className="text-xs font-bold mb-1 block">GitHub Repository Link</label>
                                <input
                                    type="text"
                                    className={`proof-input ${links.github && !isValidUrl(links.github) ? 'error' : ''}`}
                                    placeholder="https://github.com/..."
                                    value={links.github}
                                    onChange={(e) => handleLinkChange('github', e.target.value)}
                                />
                            </div>
                            <div className="input-group">
                                <label className="text-xs font-bold mb-1 block">Deployed URL (Vercel/Netlify)</label>
                                <input
                                    type="text"
                                    className={`proof-input ${links.deployed && !isValidUrl(links.deployed) ? 'error' : ''}`}
                                    placeholder="https://job-tracker-..."
                                    value={links.deployed}
                                    onChange={(e) => handleLinkChange('deployed', e.target.value)}
                                />
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="proof-side">
                    <Card title="Ship Confirmation" className="sticky-card">
                        <div className="ship-requirements mb-4">
                            <div className="req-item flex items-center gap-2 mb-2">
                                {isTestComplete ? <CheckCircle size={16} className="text-success" /> : <AlertCircle size={16} className="text-muted" />}
                                <span className={`text-xs ${isTestComplete ? 'text-success' : ''}`}>10/10 Tests Passed</span>
                            </div>
                            <div className="req-item flex items-center gap-2">
                                {linksComplete ? <CheckCircle size={16} className="text-success" /> : <AlertCircle size={16} className="text-muted" />}
                                <span className={`text-xs ${linksComplete ? 'text-success' : ''}`}>Artifact Links Provided</span>
                            </div>
                        </div>

                        <Button
                            variant="primary"
                            className="w-full gap-2 mb-3"
                            disabled={!isShipped}
                            onClick={handleCopy}
                        >
                            {copied ? <Check size={18} /> : <Copy size={18} />}
                            {copied ? 'Copied!' : 'Copy Final Submission'}
                        </Button>

                        {!isShipped && (
                            <p className="text-xxs text-center text-muted">
                                Complete all tests and provide valid links to finalize submission.
                            </p>
                        )}
                        {isShipped && (
                            <div className="text-center p-3 bg-success-light rounded border-success">
                                <ShieldCheck size={24} className="text-success mx-auto mb-1" />
                                <p className="text-xxs font-bold text-success uppercase tracking-widest">Verified & Shipped</p>
                            </div>
                        )}
                    </Card>
                </div>
            </div>

            <style>{`
                .proof-page { max-width: 900px; margin: 0 auto; }
                .grid-proof {
                    display: grid;
                    grid-template-columns: 1fr 280px;
                    gap: var(--space-4);
                }
                .border-bottom { border-bottom: 1px solid rgba(0,0,0,0.05); }
                .border-bottom:last-child { border-bottom: none; }
                .proof-input {
                    width: 100%;
                    padding: 10px 12px;
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius);
                    font-size: var(--font-size-sm);
                    background: var(--color-white);
                    transition: border-color 0.2s;
                }
                .proof-input:focus {
                    outline: none;
                    border-color: var(--color-accent);
                }
                .proof-input.error {
                    border-color: #D93025;
                    background: #FFF7F6;
                }
                .status-pill {
                    padding: 4px 10px;
                    border-radius: 20px;
                    font-size: 10px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }
                .status-pill.not-started { background: #F1F3F4; color: #5F6368; }
                .status-pill.in-progress { background: #E8F0FE; color: #1967D2; }
                .status-pill.shipped { background: #E6F4EA; color: #1E8E3E; }
                
                .bg-success-light { background: #E6F4EA; }
                .border-success { border: 1px solid #1E8E3E; }
                .text-xxs { font-size: 10px; }
                .sticky-card { position: sticky; top: 20px; }
            `}</style>
        </div>
    );
};
