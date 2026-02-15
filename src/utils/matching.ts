import type { Job } from '../data/jobs';
import type { UserPreferences } from './preferences';

export const calculateMatchScore = (job: Job, prefs: UserPreferences | null): number => {
    if (!prefs) return 0;

    let score = 0;

    // 1. Role Keywords (+25 Title, +15 Description)
    const titleMatch = prefs.roleKeywords.some(kw =>
        job.title.toLowerCase().includes(kw.toLowerCase())
    );
    if (titleMatch) score += 25;

    const descMatch = prefs.roleKeywords.some(kw =>
        job.description.toLowerCase().includes(kw.toLowerCase())
    );
    if (descMatch) score += 15;

    // 2. Location Match (+15)
    if (prefs.preferredLocations.includes(job.location)) {
        score += 15;
    }

    // 3. Mode Match (+10)
    if (prefs.preferredMode.includes(job.mode)) {
        score += 10;
    }

    // 4. Experience Match (+10)
    if (job.experience === prefs.experienceLevel) {
        score += 10;
    }

    // 5. Skills Overlap (+15 if any match)
    const skillMatch = job.skills.some(skill =>
        prefs.skills.some(userSkill => userSkill.toLowerCase() === skill.toLowerCase())
    );
    if (skillMatch) score += 15;

    // 6. Recency (+5)
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }

    // 7. Source LinkedIn (+5)
    if (job.source === 'LinkedIn') {
        score += 5;
    }

    return Math.min(score, 100);
};

export const getScoreColorClass = (score: number): string => {
    if (score >= 80) return 'score-green';
    if (score >= 60) return 'score-amber';
    if (score >= 40) return 'score-neutral';
    return 'score-grey';
};
