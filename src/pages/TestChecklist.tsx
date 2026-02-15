import { useState, useEffect } from 'react';
import { Button, Card } from '../components/UI';
import { CheckCircle, AlertTriangle, ShieldCheck, RotateCcw, Info } from 'lucide-react';

const TEST_ITEMS = [
    { id: 'prefs', label: 'Preferences persist after refresh', hint: 'Change matching threshold in Settings and refresh.' },
    { id: 'match', label: 'Match score calculates correctly', hint: 'Verify score updates when preferences are changed.' },
    { id: 'toggle', label: '"Show only matches" toggle works', hint: 'Toggle "Matches Only" in Dashboard.' },
    { id: 'save', label: 'Save job persists after refresh', hint: 'Save a job and check the Saved Jobs collection after refresh.' },
    { id: 'apply', label: 'Apply opens in new tab', hint: 'Click "Apply" on any job card.' },
    { id: 'statusPersist', label: 'Status update persists after refresh', hint: 'Update a job status and refresh.' },
    { id: 'statusFilter', label: 'Status filter works correctly', hint: 'Filter dashboard by "Applied" status.' },
    { id: 'digestScore', label: 'Digest generates top 10 by score', hint: 'Generate digest and verify scoring order.' },
    { id: 'digestPersist', label: 'Digest persists for the day', hint: 'Digest should remain even after closing tab.' },
    { id: 'noErrors', label: 'No console errors on main pages', hint: 'Check Developer Tools console for red errors.' }
];

export const TestChecklist = () => {
    const [testStatus, setTestStatus] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const stored = localStorage.getItem('jobTrackerTestStatus');
        if (stored) {
            setTestStatus(JSON.parse(stored));
        }
    }, []);

    const toggleItem = (id: string) => {
        const newStatus = { ...testStatus, [id]: !testStatus[id] };
        setTestStatus(newStatus);
        localStorage.setItem('jobTrackerTestStatus', JSON.stringify(newStatus));
    };

    const resetTests = () => {
        setTestStatus({});
        localStorage.removeItem('jobTrackerTestStatus');
    };

    const passedCount = TEST_ITEMS.filter(item => testStatus[item.id]).length;
    const allPassed = passedCount === TEST_ITEMS.length;

    return (
        <div className="test-checklist-page">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h2 className="serif">Internal Test Checklist</h2>
                    <p className="text-sm text-muted">Verify core engine functionality before final shipment.</p>
                </div>
                <Button variant="secondary" className="sm gap-1" onClick={resetTests}>
                    <RotateCcw size={14} /> Reset
                </Button>
            </div>

            <Card className="mb-4">
                <div className="flex items-center justify-between mb-4 pb-3 border-bottom">
                    <div className="flex items-center gap-3">
                        <div className={`count-circle ${allPassed ? 'bg-success' : 'bg-accent'}`}>
                            {passedCount}/10
                        </div>
                        <div>
                            <p className="font-bold text-lg mb-0">Tests Passed</p>
                            {allPassed ? (
                                <p className="text-sm text-success flex items-center gap-1">
                                    <ShieldCheck size={14} /> System ready for deployment.
                                </p>
                            ) : (
                                <p className="text-sm text-amber flex items-center gap-1">
                                    <AlertTriangle size={14} /> Resolve all issues before shipping.
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="checklist-items">
                    {TEST_ITEMS.map((item) => (
                        <div key={item.id} className="checklist-item flex items-center justify-between py-2">
                            <label className="flex items-center gap-3 cursor-pointer flex-1">
                                <input
                                    type="checkbox"
                                    checked={!!testStatus[item.id]}
                                    onChange={() => toggleItem(item.id)}
                                    className="custom-checkbox"
                                />
                                <span className={testStatus[item.id] ? 'strikethrough text-muted' : ''}>
                                    {item.label}
                                </span>
                            </label>
                            <div className="tooltip-wrapper">
                                <Info size={14} className="text-muted opacity-50" />
                                <span className="tooltip-text">{item.hint}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            <div className="flex justify-end pt-2">
                <Button
                    variant="primary"
                    className="gap-2"
                    onClick={() => window.location.href = '/jt/08-ship'}
                    disabled={!allPassed}
                >
                    {allPassed ? <CheckCircle size={18} /> : null}
                    Proceed to Shipping
                </Button>
            </div>

            <style>{`
                .test-checklist-page { max-width: 600px; margin: 0 auto; }
                .count-circle {
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-weight: 800;
                    font-size: 18px;
                }
                .bg-success { background: #1E8E3E; }
                .bg-accent { background: var(--color-accent); }
                .border-bottom { border-bottom: 1px solid var(--color-border); }
                .text-amber { color: #B06000; }
                .text-success { color: #1E8E3E; }
                .text-lg { font-size: 18px; }
                
                .checklist-item {
                    border-bottom: 1px solid rgba(0,0,0,0.05);
                }
                .checklist-item:last-child { border-bottom: none; }
                
                .custom-checkbox {
                    width: 18px;
                    height: 18px;
                    cursor: pointer;
                    accent-color: var(--color-accent);
                }
                
                .strikethrough { text-decoration: line-through; }
                
                .tooltip-wrapper {
                    position: relative;
                    display: inline-block;
                }
                .tooltip-text {
                    visibility: hidden;
                    width: 200px;
                    background-color: #333;
                    color: #fff;
                    text-align: center;
                    border-radius: 6px;
                    padding: 8px;
                    position: absolute;
                    z-index: 1;
                    bottom: 125%;
                    left: 50%;
                    margin-left: -100px;
                    opacity: 0;
                    transition: opacity 0.3s;
                    font-size: 11px;
                    pointer-events: none;
                }
                .tooltip-wrapper:hover .tooltip-text {
                    visibility: visible;
                    opacity: 1;
                }
            `}</style>
        </div>
    );
};
