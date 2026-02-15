import { Button, Card } from '../components/UI';
import { Rocket, CheckCircle, ExternalLink, Github } from 'lucide-react';

export const Ship = () => {
    return (
        <div className="ship-page p-4">
            <div className="text-center mb-5 mt-4">
                <div className="ship-icon mx-auto mb-4">
                    <Rocket size={48} className="text-accent" />
                </div>
                <h1 className="serif mb-2">Ready for Shipment</h1>
                <p className="text-muted">All internal tests have passed. The Job Notification Tracker is stable.</p>
            </div>

            <Card className="mb-4">
                <div className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                        <CheckCircle className="text-success" size={24} />
                        <h3 className="serif m-0">Final Submission Checklist</h3>
                    </div>

                    <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-center p-3 bg-light rounded">
                            <span>Lovable Project Published</span>
                            <Button variant="secondary" className="sm gap-1">
                                <ExternalLink size={14} /> Verify
                            </Button>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-light rounded">
                            <span>GitHub Repository Connected</span>
                            <Button variant="secondary" className="sm gap-1">
                                <Github size={14} /> Connect
                            </Button>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-light rounded">
                            <span>Production Deployment Sync</span>
                            <span className="badge badge-shipped">Active</span>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="flex flex-col gap-3 mt-5">
                <Button variant="primary" className="lg w-full py-4 gap-2">
                    Finalize & Submit Job Tracker
                </Button>
                <p className="text-xxs text-center text-muted uppercase font-bold tracking-widest">
                    KodNest Premium Build System • Version 1.0.0
                </p>
            </div>

            <style>{`
                .ship-page { max-width: 500px; margin: 0 auto; }
                .ship-icon {
                    width: 80px;
                    height: 80px;
                    background: var(--color-bg);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .bg-light { background: var(--color-bg); }
                .lg { font-size: 18px; font-weight: 700; height: auto; }
                .text-xxs { font-size: 10px; }
                .rounded { border-radius: var(--radius); }
                .text-success { color: #1E8E3E; }
                .badge-shipped { background: #E6F4EA; color: #1E8E3E; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: 700; }
            `}</style>
        </div>
    );
};
