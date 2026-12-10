import Config from "./../Config";
import MinterApi from "../../src";
import { PriceCommissionRequest } from "../../src/generated/proto/resources";

const HEIGHT = 35000000;

test("MinterApi().getPriceCommissionGrpc()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const grpcResult = await grpcMinterApi.getPriceCommissionGrpc(HEIGHT);
  const httpResult = await httpMinterApi.getPriceCommissionGrpc(HEIGHT);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.coin?.symbol).toBe("USDTE");
  expect(grpcResult.payloadByte).toBe("200000000000000");
});

test("MinterApi().getPriceCommissionGrpcByRequest()", async () => {
  const config = new Config();
  const grpcMinterApi = new MinterApi(config.grpcOptions);
  const httpMinterApi = new MinterApi(null, config.httpOptions);

  const request = PriceCommissionRequest.fromPartial({ height: HEIGHT });
  const grpcResult = await grpcMinterApi.getPriceCommissionGrpcByRequest(request);
  const httpResult = await httpMinterApi.getPriceCommissionGrpcByRequest(request);

  expect(grpcResult).toEqual(httpResult);
  expect(grpcResult.coin?.id).toBe(1993);
});
