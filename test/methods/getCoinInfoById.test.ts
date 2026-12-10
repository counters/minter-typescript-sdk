import Config from "./../Config";
import MinterApi from "../../src";
import { CoinIdRequest } from "../../src/generated/proto/resources";

const COIN_ID = 0;
const HEIGHT = 35000000;

test("MinterApi().getCoinInfoByIdGrpc()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const grpcResult = await grpcMinterApi.getCoinInfoByIdGrpc(COIN_ID, HEIGHT);
  const httpResult = await httpMinterApi.getCoinInfoByIdGrpc(COIN_ID, HEIGHT);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.id).toBe(COIN_ID);
  expect(grpcResult.symbol).toBe("BIP");
});

test("MinterApi().getCoinInfoByIdGrpcByRequest()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const request = CoinIdRequest.fromPartial({ id: COIN_ID, height: HEIGHT });
  const grpcResult = await grpcMinterApi.getCoinInfoByIdGrpcByRequest(request);
  const httpResult = await httpMinterApi.getCoinInfoByIdGrpcByRequest(request);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.id).toBe(COIN_ID);
});
