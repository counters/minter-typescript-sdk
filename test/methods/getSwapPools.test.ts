import Config from "./../Config";
import MinterApi from "../../src";
import { SwapPoolsRequest } from "../../src/generated/proto/resources";

const HEIGHT = 35000000;
const TEST_TIMEOUT = 120000;

test(
  "MinterApi().getSwapPoolsGrpc()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const grpcResult = await grpcMinterApi.getSwapPoolsGrpc(HEIGHT, true, 60000);
    const httpResult = await httpMinterApi.getSwapPoolsGrpc(HEIGHT, true, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.pools.length).toBeGreaterThan(0);
    expect(grpcResult.pools.some(pool => pool.ordersSell.length > 0)).toBe(true);
  },
  TEST_TIMEOUT
);

test(
  "MinterApi().getSwapPoolsGrpcByRequest()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const request = SwapPoolsRequest.fromPartial({ height: HEIGHT, orders: true });
    const grpcResult = await grpcMinterApi.getSwapPoolsGrpcByRequest(request, 60000);
    const httpResult = await httpMinterApi.getSwapPoolsGrpcByRequest(request, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.pools.length).toBeGreaterThan(0);
  },
  TEST_TIMEOUT
);
