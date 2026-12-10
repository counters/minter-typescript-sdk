import JsonToGrpc from "../src/JsonToGrpc";

test("JsonToGrpc.NetInfo() maps all fields", () => {
  const result = new JsonToGrpc().NetInfo({
    listening: true,
    listeners: ["Listener(@127.0.0.1:26656)"],
    count_peers: "1",
    peers: [
      {
        latest_block_height: "42",
        node_info: {
          protocol_version: { p2p: "8", block: "11", app: "8" },
          id: "peer-id",
          listen_addr: "tcp://0.0.0.0:26656",
          network: "minter-mainnet-5",
          version: "0.34.19",
          channels: "4020",
          moniker: "node-1",
          other: { tx_index: "on", rpc_address: "tcp://127.0.0.1:26657" }
        },
        is_outbound: true,
        connection_status: {
          duration: "1000",
          SendMonitor: {
            active: true,
            start: "2026-01-01T00:00:00Z",
            duration: "2000",
            idle: "3",
            bytes: "4",
            samples: "5",
            inst_rate: "6",
            cur_rate: "7",
            avg_rate: "8",
            peak_rate: "9",
            bytes_rem: "10",
            time_rem: "11",
            progress: "12"
          },
          RecvMonitor: {
            active: false,
            start: "2026-01-01T00:00:01Z",
            duration: "2001",
            idle: "13",
            bytes: "14",
            samples: "15",
            inst_rate: "16",
            cur_rate: "17",
            avg_rate: "18",
            peak_rate: "19",
            bytes_rem: "20",
            time_rem: "21",
            progress: "22"
          },
          channels: [{ id: "48", send_queue_capacity: "1", send_queue_size: "2", priority: "3", recently_sent: "4" }]
        },
        remote_ip: "1.2.3.4"
      }
    ]
  });

  expect(result.listening).toBe(true);
  expect(result.listeners).toEqual(["Listener(@127.0.0.1:26656)"]);
  expect(result.countPeers).toBe(1);

  const peer = result.peers[0];
  expect(peer.latestBlockHeight).toBe(42);
  expect(peer.isOutbound).toBe(true);
  expect(peer.remoteIp).toBe("1.2.3.4");
  expect(peer.nodeInfo).toEqual({
    protocolVersion: { p2p: 8, block: 11, app: 8 },
    id: "peer-id",
    listenAddr: "tcp://0.0.0.0:26656",
    network: "minter-mainnet-5",
    version: "0.34.19",
    channels: "4020",
    moniker: "node-1",
    other: { txIndex: "on", rpcAddress: "tcp://127.0.0.1:26657" }
  });

  expect(peer.connectionStatus?.duration).toBe(1000);
  expect(peer.connectionStatus?.SendMonitor).toEqual({
    active: true,
    start: "2026-01-01T00:00:00Z",
    duration: 2000,
    idle: 3,
    bytes: 4,
    samples: 5,
    instRate: 6,
    curRate: 7,
    avgRate: 8,
    peakRate: 9,
    bytesRem: 10,
    timeRem: 11,
    progress: 12
  });
  expect(peer.connectionStatus?.RecvMonitor).toEqual({
    active: false,
    start: "2026-01-01T00:00:01Z",
    duration: 2001,
    idle: 13,
    bytes: 14,
    samples: 15,
    instRate: 16,
    curRate: 17,
    avgRate: 18,
    peakRate: 19,
    bytesRem: 20,
    timeRem: 21,
    progress: 22
  });
  expect(peer.connectionStatus?.channels).toEqual([{ id: 48, sendQueueCapacity: 1, sendQueueSize: 2, priority: 3, recentlySent: 4 }]);
});
