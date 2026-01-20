declare module "liveness-core" {
    export function init_session(): void;
    export function process_frame(timestamp_ms: number): any;
    export function get_landmark_buffer_ptr(): number;
    export default function init(): Promise<void>;
}
