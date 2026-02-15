import { useState, useEffect } from 'react';
import { Button } from '../components/UI';
import { jobs } from '../data/jobs';
import { getPreferences } from '../utils/preferences';
import { calculateMatchScore, getScoreColorClass } from '../utils/matching';
import { getStatusUpdates, getStatusColorClass } from '../utils/status';
import { Mail, Copy, Send, Check } from 'lucide-react';

export const Digest = () => {
    const [digestJobs, setDigestJobs] = useState<any[]>([]);
    const [hasPreferences, setHasPreferences] = useState(false);
    const [copied, setCopied] = useState(false);
    const [statusUpdates, setStatusUpdates] = useState<any[]>([]);
    const today = new Date().toISOString().split('T')[0];
    const storageKey = `jobTrackerDigest_${today}`;

    useEffect(() => {
        const prefs = getPreferences();
        setHasPreferences(!!prefs);

        const stored = localStorage.getItem(storageKey);
        if (stored) {
            setDigestJobs(JSON.parse(stored));
        }

        setStatusUpdates(getStatusUpdates());
    }, []);

    const generateDigest = () => {
        const prefs = getPreferences();
        if (!prefs) return;

        const scoredJobs = jobs.map(job => ({
            ...job,
            matchScore: calculateMatchScore(job, prefs)
        }));

        // Sort: 1) Match Score DESC, 2) Days Ago ASC
        const sorted = scoredJobs.sort((a, b) => {
            if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
            return a.postedDaysAgo - b.postedDaysAgo;
        });

        const top10 = sorted.slice(0, 10);
        setDigestJobs(top10);
        localStorage.setItem(storageKey, JSON.stringify(top10));
    };

    const getPlainTextDigest = () => {
        let text = `Top 10 Jobs For You — 9AM Digest (${today})\n\n`;
        digestJobs.forEach((job, i) => {
            text += `${i + 1}. ${job.title} @ ${job.company}\n`;
            text += `   Match: ${job.matchScore}% | Location: ${job.location} | Exp: ${job.experience}\n`;
            text += `   Apply: ${job.applyUrl}\n\n`;
        });
        text += "This digest was generated based on your preferences.";
        return text;
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(getPlainTextDigest());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleEmail = () => {
        const body = encodeURIComponent(getPlainTextDigest());
        window.location.href = `mailto:?subject=My 9AM Job Digest&body=${body}`;
    };

    if (!hasPreferences) {
        return (
            <div className="card p-5 text-center">
                <h3 className="serif mb-2">Personalization Required</h3>
                <p className="text-muted text-sm mb-4">Set your preferences to activate the intelligent digest engine.</p>
                <Button variant="primary" onClick={() => window.location.href = '/settings'}>Go to Settings</Button>
            </div>
        );
    }

    return (
        <div className="digest-container">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="serif">Daily Digest</h2>
                    <p className="text-xs text-muted">Demo Mode: Daily 9AM trigger simulated manually.</p>
                </div>
                {!digestJobs.length ? (
                    <Button variant="primary" onClick={generateDigest} className="gap-2">
                        <Send size={18} /> Generate Today's 9AM Digest
                    </Button>
                ) : (
                    <div className="flex gap-2">
                        <Button variant="secondary" className="gap-2" onClick={handleCopy}>
                            {copied ? <Check size={18} className="text-success" /> : <Copy size={18} />}
                            {copied ? 'Copied' : 'Copy Plain Text'}
                        </Button>
                        <Button variant="secondary" className="gap-2" onClick={handleEmail}>
                            <Mail size={18} /> Email Draft
                        </Button>
                    </div>
                )}
            </div>

            {statusUpdates.length > 0 && (
                <div className="status-history-section mb-5">
                    <h3 className="serif mb-3">Recent Status Updates</h3>
                    <div className="status-history-list">
                        {statusUpdates.map((update, i) => (
                            <div key={i} className="status-history-item">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-bold text-sm mb-0">{update.jobTitle}</p>
                                        <p className="text-xxs text-muted">{update.company} • {new Date(update.timestamp).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</p>
                                    </div>
                                    <span className={`status-pill ${getStatusColorClass(update.status)}`}>
                                        {update.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {digestJobs.length > 0 ? (
                <div className="email-card">
                    <div className="email-header">
                        <h1 className="serif">Top 10 Jobs For You</h1>
                        <p className="text-muted">9AM Digest — {new Date().toLocaleDateString('en-IN', { dateStyle: 'full' })}</p>
                    </div>

                    <div className="email-body">
                        {digestJobs.map((job, index) => (
                            <div key={job.id} className="digest-item">
                                <div className="digest-item-main">
                                    <div className="digest-item-number">{index + 1}</div>
                                    <div className="flex-1">
                                        <h3 className="digest-title">{job.title}</h3>
                                        <p className="digest-company">{job.company}</p>
                                        <div className="digest-meta flex gap-3 mt-1">
                                            <span>{job.location}</span>
                                            <span>{job.experience} Exp</span>
                                        </div>
                                    </div>
                                    <div className="digest-score text-right">
                                        <div className={`score-value ${getScoreColorClass(job.matchScore)}`}>
                                            {job.matchScore}%
                                        </div>
                                        <div className="text-xxs text-muted uppercase font-bold">Fit</div>
                                    </div>
                                </div>
                                <div className="digest-item-actions mt-2">
                                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
                                        <Button variant="secondary" className="sm">View Details</Button>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="email-footer">
                        <p>This digest was generated based on your preferences.</p>
                        <p className="text-xxs mt-1">KodNest Premium Build System • Job Notification Tracker</p>
                    </div>
                </div>
            ) : (
                <div className="empty-state py-5 text-center">
                    <h3 className="serif mb-1">9AM Digest Ready</h3>
                    <p className="text-muted text-sm">Click generate to see your top matches for today.</p>
                </div>
            )}

            <style>{`
        .digest-container { max-width: 640px; margin: 0 auto; }
        .email-card {
          background: var(--color-white);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }
        .email-header {
          padding: var(--space-4);
          text-align: center;
          border-bottom: 4px solid var(--color-bg);
        }
        .email-body {
          padding: var(--space-4);
        }
        .digest-item {
          padding: var(--space-3) 0;
          border-bottom: 1px solid var(--color-border);
        }
        .digest-item:last-child { border-bottom: none; }
        .digest-item-main { display: flex; gap: var(--space-3); align-items: start; }
        .digest-item-number {
          width: 24px;
          height: 24px;
          background: var(--color-bg);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-xs);
          font-weight: 700;
          color: var(--color-accent);
          flex-shrink: 0;
        }
        .digest-title { font-size: var(--font-size-base); font-weight: 700; margin-bottom: 2px; }
        .digest-company { font-size: var(--font-size-sm); color: var(--color-accent); font-weight: 600; }
        .digest-meta { font-size: var(--font-size-xs); color: rgba(17, 17, 17, 0.6); }
        .score-value { font-size: 18px; font-weight: 800; }
        .score-green { color: #1E8E3E; }
        .score-amber { color: #B06000; }
        .score-neutral { color: #3C4043; }
        .score-grey { color: #70757A; }
        .email-footer {
          padding: var(--space-4);
          background: var(--color-bg);
          text-align: center;
          font-size: var(--font-size-xs);
          color: rgba(17, 17, 17, 0.5);
        }
        .text-xxs { font-size: 10px; }
      `}</style>
        </div>
    );
};
