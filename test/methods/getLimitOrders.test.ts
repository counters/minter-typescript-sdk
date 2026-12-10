import Config from "./../Config";
import MinterApi from "../../src";
import { LimitOrdersRequest } from "../../src/generated/proto/resources";

const ORDER_IDS = [113396, 113494];
const HEIGHT = 35390069;

test("MinterApi().getLimitOrdersGrpc()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const grpcResult = await grpcMinterApi.getLimitOrdersGrpc(ORDER_IDS, HEIGHT);
  const httpResult = await httpMinterApi.getLimitOrdersGrpc(ORDER_IDS, HEIGHT);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.orders.some(order => order.id === ORDER_IDS[0])).toBe(true);
});

test("MinterApi().getLimitOrdersGrpcByRequest()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const request = LimitOrdersRequest.fromPartial({ ids: ORDER_IDS, height: HEIGHT });
  const grpcResult = await grpcMinterApi.getLimitOrdersGrpcByRequest(request);
  const httpResult = await httpMinterApi.getLimitOrdersGrpcByRequest(request);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.orders.some(order => order.id === ORDER_IDS[0])).toBe(true);
});
