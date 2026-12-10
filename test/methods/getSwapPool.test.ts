import Config from "./../Config";
import MinterApi from "../../src";
import { SwapPoolRequest } from "../../src/generated/proto/resources";

const COIN0 = 0;
const COIN1 = 1;
const HEIGHT = 35000000;

test("MinterApi().getSwapPoolGrpc()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const grpcResult = await grpcMinterApi.getSwapPoolGrpc(COIN0, COIN1, HEIGHT);
  const httpResult = await httpMinterApi.getSwapPoolGrpc(COIN0, COIN1, HEIGHT);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.id).toBe(13);
  expect(grpcResult.amount0).toBe("47795827579534010430");
  expect(grpcResult.amount1).toBe("12445101812762479677");
  expect(grpcResult.liquidity).toBe("23347255208195287397");
});

test("MinterApi().getSwapPoolGrpcByRequest()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const request = SwapPoolRequest.fromPartial({ coin0: COIN0, coin1: COIN1, height: HEIGHT });
  const grpcResult = await grpcMinterApi.getSwapPoolGrpcByRequest(request);
  const httpResult = await httpMinterApi.getSwapPoolGrpcByRequest(request);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.id).toBe(13);
});
