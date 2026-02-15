import { useState, useEffect } from 'react';
import { Button, Card, Input, TextArea } from '../components/UI';
import { getPreferences, savePreferences } from '../utils/preferences';
import type { UserPreferences } from '../utils/preferences';
import { Save, RefreshCcw } from 'lucide-react';

const LOCATIONS = ['Bangalore', 'Pune', 'Gurgaon', 'Chennai', 'Mumbai', 'Noida', 'Hyderabad', 'Remote'];
const MODES = ['Remote', 'Hybrid', 'Onsite'];
const EXPERIENCE_LEVELS = ['Fresher', '0-1', '1-3', '3-5'];

export const Settings = () => {
    const [prefs, setPrefs] = useState<UserPreferences>({
        roleKeywords: [],
        preferredLocations: [],
        preferredMode: [],
        experienceLevel: '',
        skills: [],
        minMatchScore: 40,
    });

    const [keywordsText, setKeywordsText] = useState('');
    const [skillsText, setSkillsText] = useState('');
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    useEffect(() => {
        const stored = getPreferences();
        if (stored) {
            setPrefs(stored);
            setKeywordsText(stored.roleKeywords.join(', '));
            setSkillsText(stored.skills.join(', '));
        }
    }, []);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const updatedPrefs: UserPreferences = {
            ...prefs,
            roleKeywords: keywordsText.split(',').map(k => k.trim()).filter(k => k),
            skills: skillsText.split(',').map(s => s.trim()).filter(s => s),
        };
        savePreferences(updatedPrefs);
        setPrefs(updatedPrefs);
        setMessage({ type: 'success', text: 'Preferences saved successfully.' });
        setTimeout(() => setMessage(null), 3000);
    };

    const toggleArrayItem = (key: 'preferredLocations' | 'preferredMode', item: string) => {
        setPrefs(prev => {
            const current = prev[key];
            const next = current.includes(item)
                ? current.filter(i => i !== item)
                : [...current, item];
            return { ...prev, [key]: next };
        });
    };

    return (
        <div className="settings-page">
            <h2 className="serif mb-4">Your Build Preferences</h2>

            <Card>
                <form onSubmit={handleSave} className="flex flex-col gap-4">
                    <div className="form-group">
                        <label className="label">Role Keywords</label>
                        <p className="text-xs text-muted mb-1">Target roles (e.g., SDE, Frontend, React Developer)</p>
                        <Input
                            value={keywordsText}
                            onChange={(e) => setKeywordsText(e.target.value)}
                            placeholder="SDE, Frontend, Intern..."
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">Preferred Locations</label>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {LOCATIONS.map(loc => (
                                <button
                                    key={loc}
                                    type="button"
                                    className={`chip ${prefs.preferredLocations.includes(loc) ? 'active' : ''}`}
                                    onClick={() => toggleArrayItem('preferredLocations', loc)}
                                >
                                    {loc}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="label">Preferred Mode</label>
                        <div className="flex gap-4 mt-1">
                            {MODES.map(mode => (
                                <label key={mode} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={prefs.preferredMode.includes(mode)}
                                        onChange={() => toggleArrayItem('preferredMode', mode)}
                                    />
                                    <span className="text-sm">{mode}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="label">Experience Level</label>
                        <select
                            className="filter-select"
                            value={prefs.experienceLevel}
                            onChange={(e) => setPrefs(prev => ({ ...prev, experienceLevel: e.target.value }))}
                        >
                            <option value="">Select Level</option>
                            {EXPERIENCE_LEVELS.map(exp => (
                                <option key={exp} value={exp}>{exp}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="label">Skills</label>
                        <p className="text-xs text-muted mb-1">Your core tech stack (e.g., React, Python, Java)</p>
                        <TextArea
                            value={skillsText}
                            onChange={(e) => setSkillsText(e.target.value)}
                            placeholder="React, TypeScript, Node.js, SQL..."
                        />
                    </div>

                    <div className="form-group">
                        <div className="flex justify-between items-center mb-1">
                            <label className="label">Minimum Match Score Threshold</label>
                            <span className="text-accent font-bold">{prefs.minMatchScore}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={prefs.minMatchScore}
                            onChange={(e) => setPrefs(prev => ({ ...prev, minMatchScore: parseInt(e.target.value) }))}
                            className="range-input"
                        />
                    </div>

                    <div className="flex gap-2 pt-2 border-top">
                        <Button type="submit" variant="primary" className="gap-2">
                            <Save size={18} /> Save Preferences
                        </Button>
                        <Button type="button" variant="secondary" className="gap-2" onClick={() => window.location.reload()}>
                            <RefreshCcw size={18} /> Reset Form
                        </Button>
                    </div>

                    {message && (
                        <div className={`message-banner ${message.type}`}>
                            {message.text}
                        </div>
                    )}
                </form>
            </Card>

            <style>{`
        .label {
          display: block;
          font-weight: 600;
          font-size: var(--font-size-sm);
          color: var(--color-text-primary);
        }
        .chip {
          padding: 6px 16px;
          border: 1px solid var(--color-border);
          border-radius: 100px;
          background: var(--color-white);
          font-size: var(--font-size-xs);
          cursor: pointer;
          transition: var(--transition);
        }
        .chip.active {
          background: var(--color-accent);
          color: var(--color-white);
          border-color: var(--color-accent);
        }
        .range-input {
          width: 100%;
          accent-color: var(--color-accent);
        }
        .message-banner {
          padding: 12px;
          border-radius: var(--radius);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }
        .message-banner.success {
          background: rgba(74, 103, 65, 0.1);
          color: #155724;
        }
        .text-xs { font-size: 12px; }
      `}</style>
        </div>
    );
};
