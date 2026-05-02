export interface IAgentConfig {
    id: string;
    name: string;
    version: string;
    capabilities: string[];
}

export enum TaskStatus {
    PENDING = 'PENDING',
    RUNNING = 'RUNNING',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED'
}

export interface UserProfile {
    uid: string;
    preferences: Record<string, any>;
}
