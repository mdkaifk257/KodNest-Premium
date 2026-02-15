import { useState, useMemo } from 'react';
import { JobCard } from '../components/JobCard';
import { JobModal } from '../components/JobModal';
import { jobs } from '../data/jobs';
import type { Job } from '../data/jobs';
import { Button } from '../components/UI';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export const SavedJobs = () => {
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [savedIds, setSavedIds] = useState<string[]>(() => {
        const saved = localStorage.getItem('savedJobs');
        return saved ? JSON.parse(saved) : [];
    });
    const [toast, setToast] = useState<string | null>(null);
    const [updateTrigger, setUpdateTrigger] = useState(0);

    const savedJobs = useMemo(() => {
        return jobs.filter(job => savedIds.includes(job.id));
    }, [savedIds]);

    const handleSave = (job: Job) => {
        const newSaved = savedIds.filter(id => id !== job.id);
        setSavedIds(newSaved);
        localStorage.setItem('savedJobs', JSON.stringify(newSaved));
    };

    const handleApply = (job: Job) => {
        window.open(job.applyUrl, '_blank');
    };

    const handleStatusUpdate = (status: string) => {
        setToast(`Status updated: ${status}`);
        setUpdateTrigger(prev => prev + 1);
        setTimeout(() => setToast(null), 3000);
    };

    return (
        <div className="saved-jobs">
            {toast && (
                <div className="toast-notification">
                    <CheckCircle size={16} />
                    <span>{toast}</span>
                </div>
            )}

            {savedJobs.length > 0 ? (
                <div className="job-list">
                    <h2 className="serif mb-4">Your Saved Jobs</h2>
                    <div className="grid-list">
                        {savedJobs.map(job => (
                            <JobCard
                                key={`${job.id}-${updateTrigger}`}
                                job={job}
                                isSaved={true}
                                onView={setSelectedJob}
                                onSave={handleSave}
                                onApply={handleApply}
                                onStatusChange={handleStatusUpdate}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="empty-state premium-empty">
                    <div className="empty-content">
                        <h2 className="serif mb-2">Your collection is empty</h2>
                        <p className="text-muted mb-4">Start your search and save the jobs that catch your eye. Your future career starts with intentional choices.</p>
                        <Link to="/dashboard">
                            <Button variant="primary">Explore Jobs</Button>
                        </Link>
                    </div>
                </div>
            )}

            <JobModal
                job={selectedJob}
                onClose={() => setSelectedJob(null)}
                onApply={handleApply}
            />

            <style>{`
        .grid-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: var(--space-2);
        }
        .premium-empty {
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--color-white);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          text-align: center;
        }
        .empty-content {
          max-width: 480px;
          padding: var(--space-4);
        }
        .toast-notification {
            position: fixed;
            bottom: 24px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--color-text-primary);
            color: white;
            padding: 12px 20px;
            border-radius: 30px;
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            font-size: var(--font-size-sm);
            font-weight: 600;
            animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
            from { transform: translate(-50%, 20px); opacity: 0; }
            to { transform: translate(-50%, 0); opacity: 1; }
        }
      `}</style>
        </div>
    );
};
