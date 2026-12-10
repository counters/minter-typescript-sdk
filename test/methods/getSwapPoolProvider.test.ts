import Config from "./../Config";
import MinterApi from "../../src";
import { SwapPoolProviderRequest } from "../../src/generated/proto/resources";

const COIN0 = 0;
const COIN1 = 1;
const PROVIDER = "Mxea8b4c5fccf1863bb5f5b031fddafb296a715fd6";
const HEIGHT = 35000000;
const TEST_TIMEOUT = 120000;

test(
  "MinterApi().getSwapPoolProviderGrpc()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const grpcResult = await grpcMinterApi.getSwapPoolProviderGrpc(COIN0, COIN1, PROVIDER, HEIGHT, 60000);
    const httpResult = await httpMinterApi.getSwapPoolProviderGrpc(COIN0, COIN1, PROVIDER, HEIGHT, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.id).toBe(13);
  },
  TEST_TIMEOUT
);

test(
  "MinterApi().getSwapPoolProviderGrpcByRequest()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const request = SwapPoolProviderRequest.fromPartial({ coin0: COIN0, coin1: COIN1, provider: PROVIDER, height: HEIGHT });
    const grpcResult = await grpcMinterApi.getSwapPoolProviderGrpcByRequest(request, 60000);
    const httpResult = await httpMinterApi.getSwapPoolProviderGrpcByRequest(request, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.id).toBe(13);
  },
  TEST_TIMEOUT
);
