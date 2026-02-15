export type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected';

export interface StatusUpdate {
    jobId: string;
    jobTitle: string;
    company: string;
    status: JobStatus;
    timestamp: string;
}

const STORAGE_KEY = 'jobTrackerStatus';
const HISTORY_KEY = 'jobTrackerStatusHistory';

export const getJobStatus = (jobId: string): JobStatus => {
    const statuses = localStorage.getItem(STORAGE_KEY);
    if (!statuses) return 'Not Applied';
    const parsed = JSON.parse(statuses);
    return parsed[jobId] || 'Not Applied';
};

export const setJobStatus = (jobId: string, status: JobStatus, jobTitle: string, company: string): void => {
    // Update status mapping
    const statuses = localStorage.getItem(STORAGE_KEY);
    const parsed = statuses ? JSON.parse(statuses) : {};
    parsed[jobId] = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));

    // Update history
    const history = localStorage.getItem(HISTORY_KEY);
    const parsedHistory: StatusUpdate[] = history ? JSON.parse(history) : [];

    const newUpdate: StatusUpdate = {
        jobId,
        jobTitle,
        company,
        status,
        timestamp: new Date().toISOString()
    };

    // Keep only last 20 updates
    const updatedHistory = [newUpdate, ...parsedHistory].slice(0, 20);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
};

export const getStatusUpdates = (): StatusUpdate[] => {
    const history = localStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
};

export const getStatusColorClass = (status: JobStatus): string => {
    switch (status) {
        case 'Applied': return 'status-blue';
        case 'Rejected': return 'status-red';
        case 'Selected': return 'status-green';
        default: return 'status-neutral';
    }
};
