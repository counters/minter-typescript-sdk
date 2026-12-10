import Config from "./../Config";
import MinterApi from "../../src";
import { StatusResponse } from "../../src/generated/proto/resources";

const NETWORK = "minter-mainnet-5";
const TEST_TIMEOUT = 120000;

function expectValidStatus(result: StatusResponse): void {
  expect(typeof result.version).toBe("string");
  expect(result.version.length).toBeGreaterThan(0);
  expect(result.network).toBe(NETWORK);
  expect(Number.isInteger(result.initialHeight)).toBe(true);
  expect(result.initialHeight).toBeGreaterThan(0);
  expect(typeof result.latestBlockHash).toBe("string");
  expect(result.latestBlockHash.length).toBeGreaterThan(0);
  expect(typeof result.latestAppHash).toBe("string");
  expect(Number.isInteger(result.latestBlockHeight)).toBe(true);
  expect(result.latestBlockHeight).toBeGreaterThan(0);
  expect(typeof result.latestBlockTime).toBe("string");
  expect(Number.isInteger(result.keepLastStates)).toBe(true);
  expect(result.keepLastStates).toBeGreaterThan(0);
  expect(typeof result.totalSlashed).toBe("string");
  expect(typeof result.currentEmission).toBe("string");
  expect(typeof result.catchingUp).toBe("boolean");
  expect(typeof result.publicKey).toBe("string");
  expect(result.publicKey.length).toBeGreaterThan(0);
  expect(typeof result.nodeId).toBe("string");
  expect(result.nodeId.length).toBeGreaterThan(0);
  expect(typeof result.moniker).toBe("string");
}

test(
  "MinterApi().getStatusGrpc()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const grpcResult = await grpcMinterApi.getStatusGrpc(60000);
    const httpResult = await httpMinterApi.getStatusGrpc(60000);

    expectValidStatus(grpcResult);
    expectValidStatus(httpResult);

    // Only node identity is stable; latest block fields change between calls.
    expect(grpcResult.version).toBe(httpResult.version);
    expect(grpcResult.network).toBe(httpResult.network);
    expect(grpcResult.initialHeight).toBe(httpResult.initialHeight);
    expect(grpcResult.keepLastStates).toBe(httpResult.keepLastStates);
    expect(grpcResult.publicKey).toBe(httpResult.publicKey);
    expect(grpcResult.nodeId).toBe(httpResult.nodeId);
    expect(grpcResult.moniker).toBe(httpResult.moniker);
  },
  TEST_TIMEOUT
);
