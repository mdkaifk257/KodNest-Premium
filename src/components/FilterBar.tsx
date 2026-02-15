import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

interface FilterBarProps {
  onSearchChange: (value: string) => void;
  onFilterChange: (key: string, value: string) => void;
  onToggleMatches: (value: boolean) => void;
  showMatchesOnly: boolean;
  hasPreferences: boolean;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  onSearchChange,
  onFilterChange,
  onToggleMatches,
  showMatchesOnly,
  hasPreferences
}) => {
  return (
    <div className="filter-bar mb-4">
      <div className="search-group flex gap-2 mb-3">
        <div className="search-input-wrapper flex-1">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by title, company, or keywords..."
            className="filter-search"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="select-wrapper">
          <select className="filter-select" onChange={(e) => onFilterChange('sort', e.target.value)}>
            <option value="latest">Latest first</option>
            <option value="score">Match Score</option>
            <option value="salary">Salary (High)</option>
            <option value="oldest">Oldest first</option>
          </select>
          <ChevronDown size={14} className="select-icon" />
        </div>
      </div>

      <div className="flex justify-between items-center flex-wrap gap-3">
        <div className="dropdown-group flex flex-wrap gap-2">
          {['Location', 'Mode', 'Experience', 'Source', 'Status'].map((label) => (
            <div key={label} className="select-wrapper">
              <select
                className="filter-select sm"
                onChange={(e) => onFilterChange(label.toLowerCase(), e.target.value)}
              >
                <option value="">{label}</option>
                {label === 'Location' && ['Bangalore', 'Pune', 'Gurgaon', 'Chennai', 'Mumbai', 'Noida', 'Hyderabad', 'Remote'].map(l => <option key={l} value={l}>{l}</option>)}
                {label === 'Mode' && ['Remote', 'Hybrid', 'Onsite'].map(m => <option key={m} value={m}>{m}</option>)}
                {label === 'Experience' && ['Fresher', '0-1', '1-3', '3-5'].map(e => <option key={e} value={e}>{e}</option>)}
                {label === 'Source' && ['LinkedIn', 'Naukri', 'Indeed'].map(s => <option key={s} value={s}>{s}</option>)}
                {label === 'Status' && ['Not Applied', 'Applied', 'Rejected', 'Selected'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <ChevronDown size={12} className="select-icon" />
            </div>
          ))}
        </div>

        {hasPreferences && (
          <label className="toggle-wrapper">
            <input
              type="checkbox"
              className="toggle-input"
              checked={showMatchesOnly}
              onChange={(e) => onToggleMatches(e.target.checked)}
            />
            <span className="toggle-slider"></span>
            <span className="toggle-label text-sm">Matches Only</span>
          </label>
        )}
      </div>

      <style>{`
        .filter-bar {
          background: var(--color-white);
          padding: var(--space-2);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
        }
        
        .search-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          opacity: 0.4;
        }

        .filter-search {
          width: 100%;
          height: 40px;
          padding: 0 12px 0 40px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
        }

        .filter-search:focus {
          outline: none;
          border-color: var(--color-accent);
          background: var(--color-bg);
        }

        .select-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .filter-select {
          height: 40px;
          padding: 0 32px 0 12px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          background: var(--color-white);
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          cursor: pointer;
          appearance: none;
        }

        .filter-select.sm {
          height: 32px;
          font-size: var(--font-size-xs);
          padding: 0 24px 0 10px;
        }

        .filter-select:hover {
          border-color: var(--color-accent);
        }

        .select-icon {
          position: absolute;
          right: 12px;
          pointer-events: none;
          opacity: 0.5;
        }

        .toggle-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .toggle-input {
          display: none;
        }
        .toggle-slider {
          width: 36px;
          height: 20px;
          background: rgba(17, 17, 17, 0.1);
          border-radius: 20px;
          position: relative;
          transition: var(--transition);
        }
        .toggle-slider::before {
          content: '';
          position: absolute;
          width: 14px;
          height: 14px;
          background: var(--color-white);
          border-radius: 50%;
          top: 3px;
          left: 3px;
          transition: var(--transition);
        }
        .toggle-input:checked + .toggle-slider {
          background: var(--color-accent);
        }
        .toggle-input:checked + .toggle-slider::before {
          transform: translateX(16px);
        }
        .toggle-label {
          font-weight: 600;
          color: var(--color-text-primary);
        }
      `}</style>
    </div>
  );
};
