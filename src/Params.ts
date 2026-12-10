import {
  AddressRequest,
  BestTradeRequest,
  BestTradeRequest_Type,
  CandidateRequest,
  CandidatesRequest,
  CandidatesRequest_CandidateStatus,
  CoinIdRequest,
  CoinInfoRequest,
  EstimateCoinSellRequest,
  EventsRequest,
  LimitOrderRequest,
  LimitOrdersRequest,
  PriceCommissionRequest,
  SwapFrom,
  SwapPoolProviderRequest,
  SwapPoolRequest,
  SwapPoolsRequest,
  ValidatorsRequest
} from "./generated/proto/resources";

class Params {
  public requestCoinInfo(symbol: string, height: number | null = null): CoinInfoRequest {
    return CoinInfoRequest.fromPartial({
      symbol: symbol,
      height: height || undefined
    });
  }

  public requestCoinInfoById(id: number, height: number | null = null): CoinIdRequest {
    return CoinIdRequest.fromPartial({
      id: id,
      height: height ?? undefined
    });
  }

  public requestAddress(address: string, delegated: boolean | null = null, height: number | null = null): AddressRequest {
    return AddressRequest.fromPartial({
      address: address,
      delegated: delegated || undefined,
      height: height || undefined
    });
  }

  // tslint:disable:variable-name
  public requestEstimateCoinSell(
    coinToSell: number,
    valueToSell: string,
    coinToBuy: number = 0,
    coin_id_commission: number | null = null,
    swap_from: SwapFrom | null = null,
    route: Array<number> | null = null,
    height: number | null = null
  ): EstimateCoinSellRequest {
    return EstimateCoinSellRequest.fromPartial({
      coinIdToSell: coinToSell,
      valueToSell: valueToSell,
      coinIdToBuy: coinToBuy,
      coinIdCommission: coin_id_commission || undefined,
      swapFrom: swap_from || undefined,
      route: route || undefined,
      height: height || undefined
    });
  }

  public requestBestTrade(
    sell_coin: number,
    amount: string,
    buy_coin: number,
    type: BestTradeRequest_Type,
    max_depth: number | null = null,
    height: number | null = null
  ): BestTradeRequest {
    return BestTradeRequest.fromPartial({
      sellCoin: sell_coin,
      amount: amount,
      buyCoin: buy_coin,
      type: type,
      maxDepth: max_depth ?? undefined,
      height: height ?? undefined
    });
  }

  public requestCandidate(publicKey: string, notShowStakes: boolean | null = null, height: number | null = null): CandidateRequest {
    return CandidateRequest.fromPartial({
      publicKey: publicKey,
      notShowStakes: notShowStakes || undefined,
      height: height || undefined
    });
  }

  public requestCandidates(
    includeStakes: boolean | null = null,
    notShowStakes: boolean | null = null,
    candidateStatus: CandidatesRequest_CandidateStatus | null = null,
    height: number | null = null
  ): CandidatesRequest {
    return CandidatesRequest.fromPartial({
      includeStakes: includeStakes || undefined,
      notShowStakes: notShowStakes || undefined,
      status: candidateStatus || undefined,
      height: height || undefined
    });
  }

  public requestEvents(height: number, search: string[] | null = null): EventsRequest {
    return EventsRequest.fromPartial({
      height: height,
      search: search ?? []
    });
  }

  public requestLimitOrder(orderId: number, height: number | null = null): LimitOrderRequest {
    return LimitOrderRequest.fromPartial({
      orderId: orderId,
      height: height ?? undefined
    });
  }

  public requestLimitOrders(ids: number[], height: number | null = null): LimitOrdersRequest {
    return LimitOrdersRequest.fromPartial({
      ids: ids,
      height: height ?? undefined
    });
  }

  public requestSwapPool(coin0: number, coin1: number, height: number | null = null): SwapPoolRequest {
    return SwapPoolRequest.fromPartial({
      coin0: coin0,
      coin1: coin1,
      height: height ?? undefined
    });
  }

  public requestSwapPools(height: number | null = null, orders = false): SwapPoolsRequest {
    return SwapPoolsRequest.fromPartial({
      height: height ?? undefined,
      orders: orders
    });
  }

  public requestSwapPoolProvider(coin0: number, coin1: number, provider: string, height: number | null = null): SwapPoolProviderRequest {
    return SwapPoolProviderRequest.fromPartial({
      coin0: coin0,
      coin1: coin1,
      provider: provider,
      height: height ?? undefined
    });
  }

  public requestPriceCommission(height: number | null = null): PriceCommissionRequest {
    return PriceCommissionRequest.fromPartial({
      height: height ?? undefined
    });
  }

  public requestValidators(height: number | null = null): ValidatorsRequest {
    return ValidatorsRequest.fromPartial({
      height: height ?? undefined
    });
  }
}

export default Params;
