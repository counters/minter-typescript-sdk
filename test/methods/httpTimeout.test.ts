import * as http from "http";
import { AddressInfo } from "net";
import MinterApi from "../../src";

const RESPONSE_DELAY_MS = 2000;
const CALL_TIMEOUT_MS = 100;

let server: http.Server;
let baseUrl: string;

beforeAll(done => {
  server = http.createServer((_request, response) => {
    const timer = setTimeout(() => {
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ version: "3.3.0", network: "minter-mainnet-5" }));
    }, RESPONSE_DELAY_MS);
    timer.unref();
  });
  server.listen(0, "127.0.0.1", () => {
    const address = server.address() as AddressInfo;
    baseUrl = `http://127.0.0.1:${address.port}/v2/`;
    done();
  });
});

afterAll(done => {
  server.closeAllConnections();
  server.close(done);
});

test("MinterApi().getStatusGrpc() applies HTTP timeout", async () => {
  const minterApi = new MinterApi(null, { raw: baseUrl, timeout: null, headers: null });

  const started = Date.now();
  await expect(minterApi.getStatusGrpc(CALL_TIMEOUT_MS)).rejects.toBeDefined();
  const elapsed = Date.now() - started;

  expect(elapsed).toBeGreaterThanOrEqual(CALL_TIMEOUT_MS - 50);
  expect(elapsed).toBeLessThan(RESPONSE_DELAY_MS - 500);
}, 10000);

test("MinterApi().getStatusGrpc() falls back to HttpOptions.timeout", async () => {
  const minterApi = new MinterApi(null, { raw: baseUrl, timeout: CALL_TIMEOUT_MS, headers: null });

  const started = Date.now();
  await expect(minterApi.getStatusGrpc()).rejects.toBeDefined();
  const elapsed = Date.now() - started;

  expect(elapsed).toBeGreaterThanOrEqual(CALL_TIMEOUT_MS - 50);
  expect(elapsed).toBeLessThan(RESPONSE_DELAY_MS - 500);
}, 10000);
