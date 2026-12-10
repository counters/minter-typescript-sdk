import MinterApi from "../../src";
import TestHttpServer from "../support/TestHttpServer";

const AUTHORIZATION = "Bearer eyJh___";

let server: TestHttpServer;

beforeAll(async () => {
  server = await new TestHttpServer({ body: { version: "3.3.0", network: "minter-mainnet-5" } }).start();
});

afterAll(async () => {
  await server.stop();
});

test("MinterApi() sends HttpOptions.headers", async () => {
  const minterApi = new MinterApi(null, {
    raw: server.raw,
    timeout: null,
    headers: [{ Authorization: AUTHORIZATION }]
  });

  await minterApi.getStatusGrpc();

  const request = server.requests[server.requests.length - 1];
  expect(request.headers.authorization).toBe(AUTHORIZATION);
});

test("MinterApi() merges multiple header records", async () => {
  const minterApi = new MinterApi(null, {
    raw: server.raw,
    timeout: null,
    headers: [{ Authorization: AUTHORIZATION }, { "X-Test": "value" }]
  });

  await minterApi.getStatusGrpc();

  const request = server.requests[server.requests.length - 1];
  expect(request.headers.authorization).toBe(AUTHORIZATION);
  expect(request.headers["x-test"]).toBe("value");
});
