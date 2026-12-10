import * as grpc from "@grpc/grpc-js";
import { ApiServiceService } from "../../src/generated/proto/api";
import { StatusResponse } from "../../src/generated/proto/resources";
import MinterApi from "../../src";

const RESPONSE_DELAY_MS = 2000;
const DEADLINE_MS = 100;

let server: grpc.Server;
let port: number;
const timers = new Set<NodeJS.Timeout>();

beforeAll(async () => {
  server = new grpc.Server();
  server.addService(ApiServiceService, {
    status: (_call: grpc.ServerUnaryCall<unknown, StatusResponse>, callback: grpc.sendUnaryData<StatusResponse>) => {
      const timer = setTimeout(() => {
        callback(null, StatusResponse.fromPartial({ version: "3.3.0", network: "minter-mainnet-5" }));
      }, RESPONSE_DELAY_MS);
      timers.add(timer);
    }
  } as any);

  port = await new Promise<number>((resolve, reject) => {
    server.bindAsync("127.0.0.1:0", grpc.ServerCredentials.createInsecure(), (error, boundPort) => {
      if (error) reject(error);
      else resolve(boundPort);
    });
  });
});

afterAll(() => {
  timers.forEach(timer => clearTimeout(timer));
  timers.clear();
  server.forceShutdown();
});

test("MinterApi().getStatusGrpc() applies per-call deadline", async () => {
  const minterApi = new MinterApi({ hostname: "127.0.0.1", port, deadline: null, useTransportSecurity: false });

  const started = Date.now();
  await expect(minterApi.getStatusGrpc(DEADLINE_MS)).rejects.toMatchObject({ code: grpc.status.DEADLINE_EXCEEDED });
  const elapsed = Date.now() - started;

  expect(elapsed).toBeGreaterThanOrEqual(DEADLINE_MS - 50);
  expect(elapsed).toBeLessThan(RESPONSE_DELAY_MS - 500);
}, 10000);

test("MinterApi().getStatusGrpc() falls back to GrpcOptions.deadline", async () => {
  const minterApi = new MinterApi({ hostname: "127.0.0.1", port, deadline: DEADLINE_MS, useTransportSecurity: false });

  const started = Date.now();
  await expect(minterApi.getStatusGrpc()).rejects.toMatchObject({ code: grpc.status.DEADLINE_EXCEEDED });
  const elapsed = Date.now() - started;

  expect(elapsed).toBeGreaterThanOrEqual(DEADLINE_MS - 50);
  expect(elapsed).toBeLessThan(RESPONSE_DELAY_MS - 500);
}, 10000);
