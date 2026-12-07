export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestLandRegisterInput {
	/** 조회할 주소 */
	address: string;
	/** 번지 */
	bungi?: string;
	/** 산 여부 */
	san?: string;
	/** 대장 구분 */
	ledger?: string;
	/** 우편번호 */
	zipcode?: string;
}
/** 토지대장 조회 요청 */
export function requestLandRegister(input: RequestLandRegisterInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetLandRegisterInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 토지대장 결과 조회 */
export function getLandRegister(input: GetLandRegisterInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForLandRegister(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestLandRegister(input: RequestLandRegisterInput, options?: ApickOptions): Promise<ApickResponse>;
	getLandRegister(input: GetLandRegisterInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForLandRegister(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestLandRegister;
export default main;
