import { NexusAgent } from './core/Agent';
import { AutomationService } from './services/AutomationService';
import { IAgentConfig } from './types';

const config: IAgentConfig = {
    id: 'nd-001',
    name: 'NexusDesk Primary Agent',
    version: '1.0.0',
    capabilities: ['NLU', 'Automation', 'Integration']
};

async function bootstrap() {
    const agent = new NexusAgent(config);
    const automation = new AutomationService(agent);

    console.log("--- NexusDesk AI System Bootstrapping ---");
    
    // Example usage
    const intent = await agent.analyzeIntent("Book a meeting with the design team for tomorrow at 10 AM");
    console.log(`Detected Intent: ${intent}`);

    await automation.runDailyWorkflow();

    console.log("--- System Ready ---");
}

bootstrap().catch(err => console.error(err));
