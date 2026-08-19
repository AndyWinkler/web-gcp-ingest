import type { D1Database } from "@cloudflare/workers-types";
export type IngestTable = "contact_submissions" | "early_access_submissions";
export interface GcpEnv {
    GCP_INGEST_URL: string;
    GCP_INGEST_SECRET: string;
}
export declare function pushToGcp(db: D1Database, env: GcpEnv, table: IngestTable, rowId: number, payload: Record<string, unknown>): Promise<void>;
