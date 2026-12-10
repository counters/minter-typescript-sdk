import HttpOptions from "./types/HttpOptions";
import GrpcOptions from "./types/GrpcOptions";
import MinterHttpApi from "./MinterHttpApi";
import MinterGrpcApi from "./MinterGrpcApi";
import {
  CoinInfoResponse,
  CoinInfoRequest,
  CoinIdRequest,
  AddressResponse,
  AddressRequest,
  EstimateCoinSellResponse,
  SwapFrom,
  BestTradeResponse,
  EstimateCoinSellRequest,
  BestTradeRequest,
  CandidateResponse,
  CandidateRequest,
  CandidatesResponse,
  BestTradeRequest_Type,
  CandidatesRequest_CandidateStatus,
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
import Params from "./Params";
import ConvertAmount from "./utils/ConvertAmount";

class MinterApi {
  private readonly grpcOptions: GrpcOptions | null = null;
  private httpOptions: HttpOptions | null = null;

  private minterHttpApi: MinterHttpApi | null = null;
  private minterGrpcApi: MinterGrpcApi | null = null;

  private params = new Params();

  private convertAmount = new ConvertAmount();

  constructor(grpcOptions: GrpcOptions | null, httpOptions: HttpOptions | null = null) {
    if (grpcOptions) {
      this.grpcOptions = grpcOptions;
      this.minterGrpcApi = new MinterGrpcApi(grpcOptions);
    } else if (httpOptions) {
      this.httpOptions = httpOptions;
      this.minterHttpApi = new MinterHttpApi(httpOptions);
    } else {
      throw new Error();
    }
  }

  public getCoinInfoGrpc(symbol: string, height: number | null = null, deadline: number | null = null): Promise<CoinInfoResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getCoinInfoGrpc(this.params.requestCoinInfo(symbol, height), deadline);
    } else {
      return this.minterHttpApi!.getCoinInfoGrpc(symbol, height, deadline);
    }
  }

  public getCoinInfoByRequest(request: CoinInfoRequest, deadline: number | null = null): Promise<CoinInfoResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getCoinInfoGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getCoinInfoGrpcRequest(request, deadline);
    }
  }

  public getCoinInfoByIdGrpc(id: number, height: number | null = null, deadline: number | null = null): Promise<CoinInfoResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getCoinInfoByIdGrpc(this.params.requestCoinInfoById(id, height), deadline);
    } else {
      return this.minterHttpApi!.getCoinInfoByIdGrpc(id, height, deadline);
    }
  }

  public getCoinInfoByIdGrpcByRequest(request: CoinIdRequest, deadline: number | null = null): Promise<CoinInfoResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getCoinInfoByIdGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getCoinInfoByIdGrpcByRequest(request, deadline);
    }
  }

  public getPriceCommissionGrpc(height: number | null = null, deadline: number | null = null): Promise<PriceCommissionResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getPriceCommissionGrpc(this.params.requestPriceCommission(height), deadline);
    } else {
      return this.minterHttpApi!.getPriceCommissionGrpc(height, deadline);
    }
  }

  public getPriceCommissionGrpcByRequest(request: PriceCommissionRequest, deadline: number | null = null): Promise<PriceCommissionResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getPriceCommissionGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getPriceCommissionGrpcByRequest(request, deadline);
    }
  }

  public getValidatorsGrpc(height: number | null = null, deadline: number | null = null): Promise<ValidatorsResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getValidatorsGrpc(this.params.requestValidators(height), deadline);
    } else {
      return this.minterHttpApi!.getValidatorsGrpc(height, deadline);
    }
  }

  public getValidatorsGrpcByRequest(request: ValidatorsRequest, deadline: number | null = null): Promise<ValidatorsResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getValidatorsGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getValidatorsGrpcByRequest(request, deadline);
    }
  }

  public getStatusGrpc(deadline: number | null = null): Promise<StatusResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getStatusGrpc(deadline);
    } else {
      return this.minterHttpApi!.getStatusGrpc(deadline);
    }
  }

  public getNetInfoGrpc(deadline: number | null = null): Promise<NetInfoResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getNetInfoGrpc(deadline);
    } else {
      return this.minterHttpApi!.getNetInfoGrpc(deadline);
    }
  }

  public getAddressGrpc(address: string, delegated: boolean | null = null, height: number | null = null, deadline: number | null = null): Promise<AddressResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getAddressGrpc(this.params.requestAddress(address, delegated, height), deadline);
    } else {
      // return this.minterGrpcApi!.getAddressGrpc(this.params.requestAddress(address, delegated, height), deadline);
      return this.minterHttpApi!.getAddressGrpc(address, delegated, height, deadline);
    }
  }

  public getAddressGrpcByRequest(request: AddressRequest, deadline: number | null = null): Promise<AddressResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getAddressGrpc(request, deadline);
    } else {
      return this.minterGrpcApi!.getAddressGrpc(request, deadline);
      // return this.minterHttpApi!.getAddressGrpcRequest(request, deadline);
    }
  }

  // tslint:disable:variable-name
  public estimateCoinSellGrpc(
    coinToSell: number,
    valueToSell: number,
    coinToBuy: number = 0,
    coin_id_commission: number | null = null,
    swap_from: SwapFrom | null = null,
    route: Array<number> | null = null,
    height: number | null = null,
    deadline: number | null = null
  ): Promise<EstimateCoinSellResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.estimateCoinSellGrpc(
        this.params.requestEstimateCoinSell(coinToSell, this.convertAmount.toPip(valueToSell), coinToBuy, coin_id_commission, swap_from, route, height),
        deadline
      );
    } else {
      return this.minterHttpApi!.estimateCoinSellGrpc(coinToSell, valueToSell, coinToBuy, coin_id_commission, swap_from, route, height, deadline);
    }
  }

  public estimateCoinSellByRequest(request: EstimateCoinSellRequest, deadline: number | null = null): Promise<EstimateCoinSellResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.estimateCoinSellGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.estimateCoinSellGrpcByRequest(request, deadline);
    }
  }

  public getBestTradeGrpc(
    sell_coin: number,
    amount: number,
    buy_coin: number,
    type: BestTradeRequest_Type,
    max_depth: number | null = null,
    height: number | null = null,
    deadline: number | null = null
  ): Promise<BestTradeResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getBestTradeGrpc(this.params.requestBestTrade(sell_coin, this.convertAmount.toPip(amount), buy_coin, type, max_depth, height), deadline);
    } else {
      return this.minterHttpApi!.getBestTradeGrpc(sell_coin, amount, buy_coin, type, max_depth, height, deadline);
    }
  }

  public getBestTradeGrpcByRequest(request: BestTradeRequest, deadline: number | null = null): Promise<BestTradeResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getBestTradeGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getBestTradeGrpcByRequest(request, deadline);
    }
  }

  public getCandidateGrpc(publicKey: string, notShowStakes: boolean | null = null, height: number | null = null, deadline: number | null = null): Promise<CandidateResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getCandidateGrpc(this.params.requestCandidate(publicKey, notShowStakes, height), deadline);
    } else {
      return this.minterHttpApi!.getCandidateGrpc(publicKey, notShowStakes, height, deadline);
    }
  }

  public getCandidateGrpcByRequest(request: CandidateRequest, deadline: number | null = null): Promise<CandidateResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getCandidateGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getCandidateGrpcByRequest(request, deadline);
    }
  }

  public getCandidatesGrpc(
    includeStakes: boolean | null = null,
    notShowStakes: boolean | null = null,
    candidateStatus: CandidatesRequest_CandidateStatus | null = null,
    height: number | null = null,
    deadline: number | null = null
  ): Promise<CandidatesResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getCandidatesGrpc(this.params.requestCandidates(includeStakes, notShowStakes, candidateStatus, height), deadline);
    } else {
      return this.minterHttpApi!.getCandidatesGrpc(includeStakes, notShowStakes, candidateStatus, height, deadline);
    }
  }

  public getEventsGrpc(height: number, search: string[] | null = null, deadline: number | null = null): Promise<EventsResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getEventsGrpc(this.params.requestEvents(height, search), deadline);
    } else {
      return this.minterHttpApi!.getEventsGrpc(height, search, deadline);
    }
  }

  public getEventsGrpcByRequest(request: EventsRequest, deadline: number | null = null): Promise<EventsResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getEventsGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getEventsGrpcByRequest(request, deadline);
    }
  }

  public getLimitOrderGrpc(orderId: number, height: number | null = null, deadline: number | null = null): Promise<LimitOrderResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getLimitOrderGrpc(this.params.requestLimitOrder(orderId, height), deadline);
    } else {
      return this.minterHttpApi!.getLimitOrderGrpc(orderId, height, deadline);
    }
  }

  public getLimitOrderGrpcByRequest(request: LimitOrderRequest, deadline: number | null = null): Promise<LimitOrderResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getLimitOrderGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getLimitOrderGrpcByRequest(request, deadline);
    }
  }

  public getLimitOrdersGrpc(ids: number[], height: number | null = null, deadline: number | null = null): Promise<LimitOrdersResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getLimitOrdersGrpc(this.params.requestLimitOrders(ids, height), deadline);
    } else {
      return this.minterHttpApi!.getLimitOrdersGrpc(ids, height, deadline);
    }
  }

  public getLimitOrdersGrpcByRequest(request: LimitOrdersRequest, deadline: number | null = null): Promise<LimitOrdersResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getLimitOrdersGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getLimitOrdersGrpcByRequest(request, deadline);
    }
  }

  public getSwapPoolGrpc(coin0: number, coin1: number, height: number | null = null, deadline: number | null = null): Promise<SwapPoolResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getSwapPoolGrpc(this.params.requestSwapPool(coin0, coin1, height), deadline);
    } else {
      return this.minterHttpApi!.getSwapPoolGrpc(coin0, coin1, height, deadline);
    }
  }

  public getSwapPoolGrpcByRequest(request: SwapPoolRequest, deadline: number | null = null): Promise<SwapPoolResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getSwapPoolGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getSwapPoolGrpcByRequest(request, deadline);
    }
  }

  public getSwapPoolsGrpc(height: number | null = null, orders = false, deadline: number | null = null): Promise<SwapPoolsResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getSwapPoolsGrpc(this.params.requestSwapPools(height, orders), deadline);
    } else {
      return this.minterHttpApi!.getSwapPoolsGrpc(height, orders, deadline);
    }
  }

  public getSwapPoolsGrpcByRequest(request: SwapPoolsRequest, deadline: number | null = null): Promise<SwapPoolsResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getSwapPoolsGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getSwapPoolsGrpcByRequest(request, deadline);
    }
  }

  public getSwapPoolProviderGrpc(coin0: number, coin1: number, provider: string, height: number | null = null, deadline: number | null = null): Promise<SwapPoolResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getSwapPoolProviderGrpc(this.params.requestSwapPoolProvider(coin0, coin1, provider, height), deadline);
    } else {
      return this.minterHttpApi!.getSwapPoolProviderGrpc(coin0, coin1, provider, height, deadline);
    }
  }

  public getSwapPoolProviderGrpcByRequest(request: SwapPoolProviderRequest, deadline: number | null = null): Promise<SwapPoolResponse> {
    if (this.grpcOptions) {
      return this.minterGrpcApi!.getSwapPoolProviderGrpc(request, deadline);
    } else {
      return this.minterHttpApi!.getSwapPoolProviderGrpcByRequest(request, deadline);
    }
  }
}

export default MinterApi;
