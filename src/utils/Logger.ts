export class Logger {
    private context: string;

    constructor(context: string) {
        this.context = context;
    }

    info(message: string): void {
        console.log(`[INFO][${this.context}] ${message}`);
    }

    success(message: string): void {
        console.log(`[SUCCESS][${this.context}] ${message}`);
    }

    error(message: string, error?: any): void {
        console.error(`[ERROR][${this.context}] ${message}`, error || '');
    }
}
