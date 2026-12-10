import {
  CoinIdRequest,
  CoinInfoRequest,
  CoinInfoResponse,
  AddressRequest,
  AddressResponse,
  EstimateCoinSellRequest,
  EstimateCoinSellResponse,
  BestTradeRequest,
  BestTradeResponse,
  CandidateResponse,
  CandidateRequest,
  CandidatesRequest,
  CandidatesResponse,
  EventsRequest,
  EventsResponse,
  LimitOrderRequest,
  LimitOrderResponse,
  LimitOrdersRequest,
  LimitOrdersResponse,
  NetInfoResponse,
  PriceCommissionRequest,
  PriceCommissionResponse,
  StatusResponse,
  SwapPoolProviderRequest,
  SwapPoolRequest,
  SwapPoolResponse,
  SwapPoolsRequest,
  SwapPoolsResponse,
  ValidatorsRequest,
  ValidatorsResponse
} from "./generated/proto/resources";
import { ApiServiceClient } from "./generated/proto/api";
import { Empty } from "./generated/proto/google/protobuf/empty";
import { credentials, Metadata } from "@grpc/grpc-js";
import GrpcOptions from "./types/GrpcOptions";

const MAX_RECEIVE_MESSAGE_LENGTH = 64 * 1024 * 1024;

export default class MinterGrpcApi {
  private client: ApiServiceClient;
  private grpcOptions: GrpcOptions;

  constructor(grpcOptions: GrpcOptions) {
    this.grpcOptions = grpcOptions;
    this.client = new ApiServiceClient(`${this.grpcOptions.hostname}:${this.grpcOptions.port}`, credentials.createInsecure(), {
      "grpc.max_receive_message_length": MAX_RECEIVE_MESSAGE_LENGTH
    });
  }

  public getNetInfoGrpc(deadline: number | null = null): Promise<NetInfoResponse> {
    return new Promise<NetInfoResponse>((resolve, reject) => {
      this.client.netInfo(Empty.fromPartial({}), new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getStatusGrpc(deadline: number | null = null): Promise<StatusResponse> {
    return new Promise<StatusResponse>((resolve, reject) => {
      this.client.status(Empty.fromPartial({}), new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getCoinInfoGrpc(request: CoinInfoRequest, deadline: number | null = null): Promise<CoinInfoResponse> {
    return new Promise<CoinInfoResponse>((resolve, reject) => {
      this.client.coinInfo(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getCoinInfoByIdGrpc(request: CoinIdRequest, deadline: number | null = null): Promise<CoinInfoResponse> {
    return new Promise<CoinInfoResponse>((resolve, reject) => {
      this.client.coinInfoById(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getAddressGrpc(request: AddressRequest, deadline: number | null = null): Promise<AddressResponse> {
    return new Promise<AddressResponse>((resolve, reject) => {
      this.client.address(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }
  public estimateCoinSellGrpc(request: EstimateCoinSellRequest, deadline: number | null = null): Promise<EstimateCoinSellResponse> {
    return new Promise<EstimateCoinSellResponse>((resolve, reject) => {
      this.client.estimateCoinSell(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }
  public getBestTradeGrpc(request: BestTradeRequest, deadline: number | null = null): Promise<BestTradeResponse> {
    return new Promise<BestTradeResponse>((resolve, reject) => {
      this.client.bestTrade(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  private getOptions(deadline: number | null = null) {
    deadline = deadline ? deadline : this.grpcOptions.deadline;
    if (deadline)
      return {
        deadline: new Date().setMilliseconds(new Date().getMilliseconds() + deadline)
      };
    else return {};
  }

  public getCandidateGrpc(request: CandidateRequest, deadline: number | null = null): Promise<CandidateResponse> {
    return new Promise<CandidateResponse>((resolve, reject) => {
      this.client.candidate(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getCandidatesGrpc(request: CandidatesRequest, deadline: number | null = null): Promise<CandidatesResponse> {
    return new Promise<CandidatesResponse>((resolve, reject) => {
      this.client.candidates(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getEventsGrpc(request: EventsRequest, deadline: number | null = null): Promise<EventsResponse> {
    return new Promise<EventsResponse>((resolve, reject) => {
      this.client.events(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getLimitOrderGrpc(request: LimitOrderRequest, deadline: number | null = null): Promise<LimitOrderResponse> {
    return new Promise<LimitOrderResponse>((resolve, reject) => {
      this.client.limitOrder(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getLimitOrdersGrpc(request: LimitOrdersRequest, deadline: number | null = null): Promise<LimitOrdersResponse> {
    return new Promise<LimitOrdersResponse>((resolve, reject) => {
      this.client.limitOrders(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getSwapPoolGrpc(request: SwapPoolRequest, deadline: number | null = null): Promise<SwapPoolResponse> {
    return new Promise<SwapPoolResponse>((resolve, reject) => {
      this.client.swapPool(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getSwapPoolsGrpc(request: SwapPoolsRequest, deadline: number | null = null): Promise<SwapPoolsResponse> {
    return new Promise<SwapPoolsResponse>((resolve, reject) => {
      this.client.swapPools(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getSwapPoolProviderGrpc(request: SwapPoolProviderRequest, deadline: number | null = null): Promise<SwapPoolResponse> {
    return new Promise<SwapPoolResponse>((resolve, reject) => {
      this.client.swapPoolProvider(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getPriceCommissionGrpc(request: PriceCommissionRequest, deadline: number | null = null): Promise<PriceCommissionResponse> {
    return new Promise<PriceCommissionResponse>((resolve, reject) => {
      this.client.priceCommission(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }

  public getValidatorsGrpc(request: ValidatorsRequest, deadline: number | null = null): Promise<ValidatorsResponse> {
    return new Promise<ValidatorsResponse>((resolve, reject) => {
      this.client.validators(request, new Metadata(), this.getOptions(deadline), (err, response) => {
        if (err) reject(err);
        else resolve(response);
      });
    });
  }
}
