import Config from "./../Config";
import MinterApi from "../../src";
import { LimitOrderRequest } from "../../src/generated/proto/resources";

const ORDER_ID = 113396;
const HEIGHT = 35390069;

test("MinterApi().getLimitOrderGrpc()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const grpcResult = await grpcMinterApi.getLimitOrderGrpc(ORDER_ID, HEIGHT);
  const httpResult = await httpMinterApi.getLimitOrderGrpc(ORDER_ID, HEIGHT);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.id).toBe(ORDER_ID);
  expect(grpcResult.height).toBe(HEIGHT);
});

test("MinterApi().getLimitOrderGrpcByRequest()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const request = LimitOrderRequest.fromPartial({ orderId: ORDER_ID, height: HEIGHT });
  const grpcResult = await grpcMinterApi.getLimitOrderGrpcByRequest(request);
  const httpResult = await httpMinterApi.getLimitOrderGrpcByRequest(request);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.id).toBe(ORDER_ID);
});
