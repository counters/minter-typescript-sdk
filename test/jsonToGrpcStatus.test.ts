import JsonToGrpc from "../src/JsonToGrpc";

test("JsonToGrpc.Status() maps all fields", () => {
  const result = new JsonToGrpc().Status({
    version: "3.3.0",
    network: "minter-mainnet-5",
    initial_height: "10197000",
    latest_block_hash: "HASH",
    latest_app_hash: "APP_HASH",
    latest_block_height: "41225248",
    latest_block_time: "2026-12-10T11:14:32.342959193Z",
    keep_last_states: "1000000000",
    total_slashed: "16028897820836710737738515",
    current_emission: "8777949124421669864558827340",
    catching_up: false,
    public_key: "Mp0102A0B1C2D3E4F5061728394A5B6C7D8E9F0A1B2C3D4E5F60718293A4B5C6D7E8",
    node_id: "0102A0B1C2D3E4F5061728394A5B6C7D8E9F0A1B",
    moniker: "node"
  });

  expect(result).toEqual({
    version: "3.3.0",
    network: "minter-mainnet-5",
    initialHeight: 10197000,
    latestBlockHash: "HASH",
    latestAppHash: "APP_HASH",
    latestBlockHeight: 41225248,
    latestBlockTime: "2026-12-10T11:14:32.342959193Z",
    keepLastStates: 1000000000,
    totalSlashed: "16028897820836710737738515",
    currentEmission: "8777949124421669864558827340",
    catchingUp: false,
    publicKey: "Mp0102A0B1C2D3E4F5061728394A5B6C7D8E9F0A1B2C3D4E5F60718293A4B5C6D7E8",
    nodeId: "0102A0B1C2D3E4F5061728394A5B6C7D8E9F0A1B",
    moniker: "node"
  });
});
