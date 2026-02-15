import { useState, useMemo, useEffect } from 'react';
import { JobCard } from '../components/JobCard';
import { JobModal } from '../components/JobModal';
import { FilterBar } from '../components/FilterBar';
import { jobs } from '../data/jobs';
import type { Job } from '../data/jobs';
import { getPreferences } from '../utils/preferences';
import type { UserPreferences } from '../utils/preferences';
import { calculateMatchScore } from '../utils/matching';
import { getJobStatus } from '../utils/status';
import { Button } from '../components/UI';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle } from 'lucide-react';

export const Dashboard = () => {
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState<Record<string, string>>({ sort: 'latest' });
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [savedJobs, setSavedJobs] = useState<string[]>([]);
    const [showMatchesOnly, setShowMatchesOnly] = useState(false);
    const [preferences, setPreferences] = useState<UserPreferences | null>(null);
    const [toast, setToast] = useState<string | null>(null);
    const [updateTrigger, setUpdateTrigger] = useState(0);

    useEffect(() => {
        const stored = localStorage.getItem('savedJobs');
        if (stored) setSavedJobs(JSON.parse(stored));

        const prefs = getPreferences();
        setPreferences(prefs);
    }, []);

    const toggleSave = (job: Job) => {
        const newSaved = savedJobs.includes(job.id)
            ? savedJobs.filter(id => id !== job.id)
            : [...savedJobs, job.id];
        setSavedJobs(newSaved);
        localStorage.setItem('savedJobs', JSON.stringify(newSaved));
    };

    const handleStatusUpdate = (status: string) => {
        setToast(`Status updated: ${status}`);
        setUpdateTrigger(prev => prev + 1);
        setTimeout(() => setToast(null), 3000);
    };

    const jobsWithScores = useMemo(() => {
        return jobs.map(job => ({
            ...job,
            matchScore: calculateMatchScore(job, preferences),
            status: getJobStatus(job.id)
        }));
    }, [preferences, updateTrigger]);

    const filteredJobs = useMemo(() => {
        let result = jobsWithScores.filter(job => {
            const matchesSearch =
                job.title.toLowerCase().includes(search.toLowerCase()) ||
                job.company.toLowerCase().includes(search.toLowerCase()) ||
                job.description.toLowerCase().includes(search.toLowerCase());

            const matchesLocation = !filters.location || job.location === filters.location;
            const matchesMode = !filters.mode || job.mode === filters.mode;
            const matchesExp = !filters.experience || job.experience === filters.experience;
            const matchesSource = !filters.source || job.source === filters.source;
            const matchesStatus = !filters.status || job.status === filters.status;

            const aboveThreshold = !showMatchesOnly || (preferences && job.matchScore >= preferences.minMatchScore);

            return matchesSearch && matchesLocation && matchesMode && matchesExp && matchesSource && matchesStatus && aboveThreshold;
        });

        // Sorting
        result.sort((a, b) => {
            if (filters.sort === 'latest') return a.postedDaysAgo - b.postedDaysAgo;
            if (filters.sort === 'oldest') return b.postedDaysAgo - a.postedDaysAgo;
            if (filters.sort === 'score') return b.matchScore - a.matchScore;
            if (filters.sort === 'salary') {
                const getSalary = (s: string) => {
                    const match = s.match(/(\d+\.?\d*)/);
                    return match ? parseFloat(match[1]) : 0;
                };
                return getSalary(b.salaryRange) - getSalary(a.salaryRange);
            }
            return 0;
        });

        return result;
    }, [search, filters, jobsWithScores, showMatchesOnly, preferences]);

    return (
        <div className="dashboard">
            {toast && (
                <div className="toast-notification">
                    <CheckCircle size={16} />
                    <span>{toast}</span>
                </div>
            )}

            {!preferences && (
                <div className="preferences-banner mb-3">
                    <div className="flex items-center gap-2">
                        <AlertCircle size={20} className="text-accent" />
                        <p className="text-sm font-bold">Set your preferences to activate intelligent matching.</p>
                    </div>
                    <Link to="/settings">
                        <Button variant="secondary" className="sm">Configure</Button>
                    </Link>
                </div>
            )}

            <FilterBar
                onSearchChange={setSearch}
                onFilterChange={(k, v) => setFilters(prev => ({ ...prev, [k]: v }))}
                onToggleMatches={setShowMatchesOnly}
                showMatchesOnly={showMatchesOnly}
                hasPreferences={!!preferences}
            />

            {filteredJobs.length > 0 ? (
                <div className="job-grid">
                    {filteredJobs.map(job => (
                        <JobCard
                            key={`${job.id}-${updateTrigger}`}
                            job={job}
                            matchScore={job.matchScore}
                            isSaved={savedJobs.includes(job.id)}
                            onView={setSelectedJob}
                            onSave={toggleSave}
                            onApply={(j) => window.open(j.applyUrl, '_blank')}
                            onStatusChange={handleStatusUpdate}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state py-5 text-center">
                    <div className="premium-icon mb-3">✧</div>
                    <h3 className="serif mb-1">No matches found</h3>
                    <p className="text-muted text-sm mb-3">No roles match your criteria. Adjust filters or lower your matching threshold.</p>
                    <Button variant="secondary" onClick={() => {
                        setSearch('');
                        setFilters({ sort: 'latest' });
                        setShowMatchesOnly(false);
                    }}>Clear All Filters</Button>
                </div>
            )}

            <JobModal
                job={selectedJob}
                onClose={() => setSelectedJob(null)}
                onApply={(j) => window.open(j.applyUrl, '_blank')}
            />

            <style>{`
                .job-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
                    gap: var(--space-3);
                }
                .preferences-banner {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 16px 24px;
                    background: #FFF5F5;
                    border: 1px solid #FED7D7;
                    border-radius: var(--radius);
                }
                .empty-state .premium-icon {
                    font-size: 40px;
                    color: var(--color-accent);
                    opacity: 0.3;
                }
                .py-5 { padding-top: var(--space-5); padding-bottom: var(--space-5); }
                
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

                @media (max-width: 768px) {
                    .job-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </div>
    );
};
