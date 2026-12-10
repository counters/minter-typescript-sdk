import Config from "./../Config";
import MinterApi from "../../src";
import { ValidatorsRequest } from "../../src/generated/proto/resources";

const HEIGHT = 35000000;
const TEST_TIMEOUT = 120000;

test(
  "MinterApi().getValidatorsGrpc()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const grpcResult = await grpcMinterApi.getValidatorsGrpc(HEIGHT, 60000);
    const httpResult = await httpMinterApi.getValidatorsGrpc(HEIGHT, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.validators.length).toBeGreaterThan(0);
    expect(grpcResult.validators[0].publicKey).not.toBe("");
    expect(grpcResult.validators[0].votingPower).toBeGreaterThan(0);
  },
  TEST_TIMEOUT
);

test(
  "MinterApi().getValidatorsGrpcByRequest()",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const request = ValidatorsRequest.fromPartial({ height: HEIGHT });
    const grpcResult = await grpcMinterApi.getValidatorsGrpcByRequest(request, 60000);
    const httpResult = await httpMinterApi.getValidatorsGrpcByRequest(request, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.validators.length).toBeGreaterThan(0);
  },
  TEST_TIMEOUT
);
