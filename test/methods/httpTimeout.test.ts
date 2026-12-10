import MinterApi from "../../src";
import TestHttpServer from "../support/TestHttpServer";

const RESPONSE_DELAY_MS = 2000;
const CALL_TIMEOUT_MS = 100;

let server: TestHttpServer;

beforeAll(async () => {
  server = await new TestHttpServer({
    delayMs: RESPONSE_DELAY_MS,
    body: { version: "3.3.0", network: "minter-mainnet-5" }
  }).start();
});

afterAll(async () => {
  await server.stop();
});

test("MinterApi().getStatusGrpc() applies HTTP timeout", async () => {
  const minterApi = new MinterApi(null, { raw: server.raw, timeout: null, headers: null });

  const started = Date.now();
  await expect(minterApi.getStatusGrpc(CALL_TIMEOUT_MS)).rejects.toBeDefined();
  const elapsed = Date.now() - started;

  expect(elapsed).toBeGreaterThanOrEqual(CALL_TIMEOUT_MS - 50);
  expect(elapsed).toBeLessThan(RESPONSE_DELAY_MS - 500);
}, 10000);

test("MinterApi().getStatusGrpc() falls back to HttpOptions.timeout", async () => {
  const minterApi = new MinterApi(null, { raw: server.raw, timeout: CALL_TIMEOUT_MS, headers: null });

  const started = Date.now();
  await expect(minterApi.getStatusGrpc()).rejects.toBeDefined();
  const elapsed = Date.now() - started;

  expect(elapsed).toBeGreaterThanOrEqual(CALL_TIMEOUT_MS - 50);
  expect(elapsed).toBeLessThan(RESPONSE_DELAY_MS - 500);
}, 10000);
