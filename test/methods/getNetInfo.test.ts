import Config from "./../Config";
import MinterApi from "../../src";
import { NetInfoResponse } from "../../src/generated/proto/resources";

const NETWORK = "minter-mainnet-5";
const TEST_TIMEOUT = 120000;

function networks(result: NetInfoResponse): string[] {
  return [...new Set(result.peers.map(peer => peer.nodeInfo?.network).filter((network): network is string => Boolean(network)))].sort();
}

function expectValidNetInfo(result: NetInfoResponse): void {
  expect(typeof result.listening).toBe("boolean");
  expect(Array.isArray(result.listeners)).toBe(true);
  expect(Array.isArray(result.peers)).toBe(true);
  expect(result.countPeers).toBe(result.peers.length);

  for (const peer of result.peers) {
    expect(typeof peer.isOutbound).toBe("boolean");
    expect(typeof peer.remoteIp).toBe("string");

    if (peer.nodeInfo) {
      expect(peer.nodeInfo.network).toBe(NETWORK);
      expect(typeof peer.nodeInfo.id).toBe("string");
      expect(peer.nodeInfo.id.length).toBeGreaterThan(0);
      expect(typeof peer.nodeInfo.version).toBe("string");
    }

    if (peer.connectionStatus) {
      expect(Array.isArray(peer.connectionStatus.channels)).toBe(true);
      for (const channel of peer.connectionStatus.channels) {
        expect(typeof channel.id).toBe("number");
        expect(typeof channel.sendQueueCapacity).toBe("number");
      }
    }
  }
}

test(
  "MinterApi().getNetInfoGrpc()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const grpcResult = await grpcMinterApi.getNetInfoGrpc(60000);
    const httpResult = await httpMinterApi.getNetInfoGrpc(60000);

    expectValidNetInfo(grpcResult);
    expectValidNetInfo(httpResult);

    expect(grpcResult.listening).toBe(httpResult.listening);
    expect(networks(grpcResult)).toEqual(networks(httpResult));
  },
  TEST_TIMEOUT
);
