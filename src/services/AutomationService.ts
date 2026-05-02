import { NexusAgent } from '../core/Agent';

export class AutomationService {
    private agent: NexusAgent;

    constructor(agent: NexusAgent) {
        this.agent = agent;
    }

    public async runDailyWorkflow() {
        console.log("Starting daily automated workflow...");
        await this.agent.executeTask("SYNC_CALENDAR", {});
        await this.agent.executeTask("SUMMARIZE_EMAILS", {});
        console.log("Daily workflow finished.");
    }
}
