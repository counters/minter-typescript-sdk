import Config from "./../Config";
import MinterApi from "../../src";
import { BestTradeRequest, BestTradeRequest_Type } from "../../src/generated/proto/resources";

const SELL_COIN = 0;
const BUY_COIN = 1;
const HEIGHT = 35000000;
const MAX_DEPTH = 4;
const TEST_TIMEOUT = 120000;

test(
  "MinterApi().getBestTradeGrpc() input",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const grpcResult = await grpcMinterApi.getBestTradeGrpc(SELL_COIN, 1, BUY_COIN, BestTradeRequest_Type.input, MAX_DEPTH, HEIGHT, 60000);
    const httpResult = await httpMinterApi.getBestTradeGrpc(SELL_COIN, 1, BUY_COIN, BestTradeRequest_Type.input, MAX_DEPTH, HEIGHT, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.path.length).toBeGreaterThan(0);
    expect(grpcResult.result).not.toBe("");
  },
  TEST_TIMEOUT
);

test(
  "MinterApi().getBestTradeGrpc() output",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const grpcResult = await grpcMinterApi.getBestTradeGrpc(SELL_COIN, 1, BUY_COIN, BestTradeRequest_Type.output, MAX_DEPTH, HEIGHT, 60000);
    const httpResult = await httpMinterApi.getBestTradeGrpc(SELL_COIN, 1, BUY_COIN, BestTradeRequest_Type.output, MAX_DEPTH, HEIGHT, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.path.length).toBeGreaterThan(0);
    expect(grpcResult.result).not.toBe("");
  },
  TEST_TIMEOUT
);

test(
  "MinterApi().getBestTradeGrpcByRequest()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const request = BestTradeRequest.fromPartial({
      sellCoin: SELL_COIN,
      buyCoin: BUY_COIN,
      amount: "1000000000000000000",
      type: BestTradeRequest_Type.input,
      maxDepth: MAX_DEPTH,
      height: HEIGHT
    });
    const grpcResult = await grpcMinterApi.getBestTradeGrpcByRequest(request, 60000);
    const httpResult = await httpMinterApi.getBestTradeGrpcByRequest(request, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.path.length).toBeGreaterThan(0);
    expect(grpcResult.result).not.toBe("");
  },
  TEST_TIMEOUT
);
