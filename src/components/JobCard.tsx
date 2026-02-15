import { MapPin, Briefcase, IndianRupee, Clock, ExternalLink, Bookmark, Info, CheckCircle, XCircle, Send, Circle } from 'lucide-react';
import { Button, Badge } from './UI';
import type { Job } from '../data/jobs';
import { getJobStatus, setJobStatus, getStatusColorClass } from '../utils/status';
import type { JobStatus } from '../utils/status';

interface JobCardProps {
    job: Job;
    isSaved?: boolean;
    matchScore?: number;
    onView: (job: Job) => void;
    onSave: (job: Job) => void;
    onApply: (job: Job) => void;
    onStatusChange?: (status: JobStatus) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, isSaved, matchScore, onView, onSave, onApply, onStatusChange }) => {
    const status = getJobStatus(job.id);

    const getScoreClass = (score: number) => {
        if (score >= 80) return 'score-green';
        if (score >= 60) return 'score-amber';
        if (score >= 40) return 'score-neutral';
        return 'score-grey';
    };

    const handleStatusUpdate = (newStatus: JobStatus) => {
        setJobStatus(job.id, newStatus, job.title, job.company);
        if (onStatusChange) onStatusChange(newStatus);
    };

    return (
        <div className="card job-card">
            <div className="card-content">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="job-title">{job.title}</h3>
                            {matchScore !== undefined && (
                                <span className={`match-badge ${getScoreClass(matchScore)}`}>
                                    {matchScore}% Match
                                </span>
                            )}
                        </div>
                        <p className="job-company">{job.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <Badge status={job.postedDaysAgo === 0 ? 'in-progress' : 'not-started'}>
                            {job.source}
                        </Badge>
                        <span className={`status-pill ${getStatusColorClass(status)}`}>
                            {status}
                        </span>
                    </div>
                </div>

                <div className="job-meta grid-2-col gap-1 mb-3">
                    <div className="flex items-center gap-1 text-sm text-muted">
                        <MapPin size={14} /> {job.location} • {job.mode}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted">
                        <Briefcase size={14} /> {job.experience} yrs
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted">
                        <IndianRupee size={14} /> {job.salaryRange}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted">
                        <Clock size={14} /> {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} days ago`}
                    </div>
                </div>

                <div className="status-actions mb-3 pt-2 border-top">
                    <p className="text-xxs uppercase font-bold text-muted mb-2 tracking-wider">Update Status</p>
                    <div className="flex gap-1">
                        <button
                            className={`status-btn ${status === 'Not Applied' ? 'active' : ''}`}
                            onClick={() => handleStatusUpdate('Not Applied')}
                            title="Not Applied"
                        >
                            <Circle size={14} />
                        </button>
                        <button
                            className={`status-btn applied ${status === 'Applied' ? 'active' : ''}`}
                            onClick={() => handleStatusUpdate('Applied')}
                            title="Applied"
                        >
                            <Send size={14} />
                        </button>
                        <button
                            className={`status-btn selected ${status === 'Selected' ? 'active' : ''}`}
                            onClick={() => handleStatusUpdate('Selected')}
                            title="Selected"
                        >
                            <CheckCircle size={14} />
                        </button>
                        <button
                            className={`status-btn rejected ${status === 'Rejected' ? 'active' : ''}`}
                            onClick={() => handleStatusUpdate('Rejected')}
                            title="Rejected"
                        >
                            <XCircle size={14} />
                        </button>
                    </div>
                </div>

                <div className="flex gap-2">
                    <Button variant="secondary" className="flex-1 gap-1 py-1" onClick={() => onView(job)}>
                        <Info size={16} /> View
                    </Button>
                    <Button variant="secondary" className="flex-1 gap-1 py-1" onClick={() => onSave(job)}>
                        <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} /> {isSaved ? 'Saved' : 'Save'}
                    </Button>
                    <Button variant="primary" className="flex-1 gap-1 py-1" onClick={() => onApply(job)}>
                        <ExternalLink size={16} /> Apply
                    </Button>
                </div>
            </div>

            <style>{`
        .job-card {
          margin-bottom: var(--space-2);
          transition: transform 0.2s ease;
        }
        .job-card:hover {
          transform: translateY(-2px);
          border-color: var(--color-accent);
        }
        .job-title {
          font-family: var(--font-heading);
          font-size: var(--font-size-base);
          font-weight: 700;
          color: var(--color-text-primary);
          line-height: var(--line-height-tight);
        }
        .match-badge {
          font-size: 11px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 4px;
          text-transform: uppercase;
        }
        .score-green { background: #E6F4EA; color: #1E8E3E; }
        .score-amber { background: #FEF7E0; color: #B06000; }
        .score-neutral { background: #F1F3F4; color: #3C4043; }
        .score-grey { background: #F8F9FA; color: #70757A; opacity: 0.6; }
        .job-company {
          font-size: var(--font-size-sm);
          color: var(--color-accent);
          font-weight: 500;
        }
        .job-meta {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .text-sm { font-size: 13px; }
        .text-xxs { font-size: 10px; }
        .border-top { border-top: 1px solid var(--color-border); }
        
        .status-pill {
            font-size: 10px;
            font-weight: 700;
            padding: 1px 6px;
            border-radius: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .status-neutral { background: #F1F3F4; color: #5F6368; }
        .status-blue { background: #E8F0FE; color: #1967D2; }
        .status-green { background: #E6F4EA; color: #1E8E3E; }
        .status-red { background: #FCE8E6; color: #D93025; }

        .status-actions {
            display: flex;
            flex-direction: column;
        }
        .status-btn {
            width: 32px;
            height: 32px;
            border-radius: 6px;
            border: 1px solid var(--color-border);
            background: var(--color-white);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            color: var(--color-text-primary);
            opacity: 0.4;
            transition: all 0.2s ease;
        }
        .status-btn:hover {
            opacity: 0.8;
            background: var(--color-bg);
        }
        .status-btn.active {
            opacity: 1;
            border-color: var(--color-accent);
            background: var(--color-bg);
        }
        .status-btn.applied.active { color: #1967D2; border-color: #1967D2; background: #E8F0FE; }
        .status-btn.selected.active { color: #1E8E3E; border-color: #1E8E3E; background: #E6F4EA; }
        .status-btn.rejected.active { color: #D93025; border-color: #D93025; background: #FCE8E6; }
        
        .py-1 { padding-top: 8px; padding-bottom: 8px; }
      `}</style>
        </div>
    );
};
