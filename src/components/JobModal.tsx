import { X, MapPin, Briefcase, IndianRupee, Clock, ExternalLink } from 'lucide-react';
import { Button, Badge } from './UI';
import type { Job } from '../data/jobs';

interface JobModalProps {
    job: Job | null;
    onClose: () => void;
    onApply: (job: Job) => void;
}

export const JobModal: React.FC<JobModalProps> = ({ job, onClose, onApply }) => {
    if (!job) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    <X size={24} />
                </button>

                <div className="modal-header mb-4">
                    <h1 className="serif mb-1">{job.title}</h1>
                    <p className="text-accent font-bold">{job.company}</p>
                </div>

                <div className="grid-2-col gap-3 mb-4">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <MapPin size={18} className="text-muted" />
                            <span>{job.location} • {job.mode}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Briefcase size={18} className="text-muted" />
                            <span>{job.experience} years experience</span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <IndianRupee size={18} className="text-muted" />
                            <span>{job.salaryRange}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={18} className="text-muted" />
                            <span>Posted {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} days ago`}</span>
                        </div>
                    </div>
                </div>

                <div className="mb-4">
                    <h3 className="serif mb-2">Job Description</h3>
                    <p className="text-block leading-relaxed">{job.description}</p>
                </div>

                <div className="mb-5">
                    <h3 className="serif mb-2">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                            <Badge key={skill}>{skill}</Badge>
                        ))}
                    </div>
                </div>

                <div className="modal-footer flex gap-3 pt-4 border-top">
                    <Button variant="secondary" className="flex-1" onClick={onClose}>Close</Button>
                    <Button variant="primary" className="flex-1 gap-2" onClick={() => onApply(job)}>
                        Apply Now <ExternalLink size={18} />
                    </Button>
                </div>
            </div>

            <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(17, 17, 17, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          backdrop-filter: blur(2px);
          animation: fadeIn 0.2s ease-out;
        }
        .modal-content {
          background: var(--color-bg);
          width: 90%;
          max-width: 640px;
          max-height: 90vh;
          padding: var(--space-4);
          position: relative;
          border-radius: var(--radius);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          overflow-y: auto;
          animation: slideUp 0.3s ease-out;
        }
        .modal-close {
          position: absolute;
          top: var(--space-3);
          right: var(--space-3);
          color: var(--color-text-primary);
          opacity: 0.5;
        }
        .modal-close:hover { opacity: 1; }
        .text-accent { color: var(--color-accent); }
        .border-top { border-top: 1px solid var(--color-border); }
        .leading-relaxed { line-height: 1.8; }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
        </div>
    );
};
