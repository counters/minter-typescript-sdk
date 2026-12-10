import {
  AddressBalance,
  AddressDelegatedBalance,
  AddressResponse,
  BestTradeResponse,
  CandidateResponse,
  CandidateResponse_Stake,
  CandidatesResponse,
  Coin,
  CoinInfoResponse,
  EstimateCoinSellResponse,
  EventsResponse,
  LimitOrderResponse,
  LimitOrdersResponse,
  Multisig,
  SwapPoolResponse,
  SwapPoolsResponse,
  SwapPoolsResponse_SwapPool,
  SwapPoolsResponse_SwapPool_LimitOrder
} from "./generated/proto/resources";
import ConvertSwapFrom from "./convert/ConvertSwapFrom";

class JsonToGrpc {
  private convertSwapFrom = new ConvertSwapFrom();

  public CoinInfo(value: any): CoinInfoResponse {
    return CoinInfoResponse.fromPartial({
      id: Number(value.id),
      name: value.name,
      symbol: value.symbol,
      volume: value.volume,
      crr: Number(value.crr),
      reserveBalance: value.reserve_balance,
      maxSupply: value.max_supply,
      ownerAddress: value.owner_address || undefined,
      mintable: value.mintable,
      burnable: value.burnable
    });
  }

  public Address(value: any): AddressResponse {
    const balanceList: Array<AddressBalance> = value.balance.map((item: any) =>
      AddressBalance.fromPartial({
        coin: this.coinByJson(item.coin),
        value: item.value,
        bipValue: item.bip_value
      })
    );
    const totalList: Array<AddressBalance> = value.total.map((item: any) =>
      AddressBalance.fromPartial({
        coin: this.coinByJson(item.coin),
        value: item.value,
        bipValue: item.bip_value
      })
    );
    const delegatedList: Array<AddressDelegatedBalance> = value.delegated.map((item: any) =>
      AddressDelegatedBalance.fromPartial({
        coin: this.coinByJson(item.coin),
        value: item.value,
        bipValue: item.bip_value,
        delegateBipValue: item.delegate_bip_value
      })
    );
    let multisig: Multisig | undefined;
    if (value.multisig) {
      multisig = Multisig.fromPartial({
        threshold: value.multisig.threshold,
        addresses: value.multisig.addresses,
        weights: value.multisig.weights
      });
    }

    return AddressResponse.fromPartial({
      balance: balanceList,
      delegated: delegatedList,
      total: totalList,
      transactionCount: value.transaction_count,
      bipValue: value.bip_value,
      lockedStakeUntilBlock: value.locked_stake_until_block,
      multisig: multisig
    });
  }

  public EstimateCoinSell(value: Record<string, any>): EstimateCoinSellResponse {
    const swapFrom = this.convertSwapFrom.getSwapFrom(value.swap_from);
    if (swapFrom === null) throw new Error(value.swap_from);
    return EstimateCoinSellResponse.fromPartial({
      willGet: value.will_get,
      commission: value.commission,
      swapFrom: swapFrom
    });
  }

  public BestTrade(value: Record<string, any>): BestTradeResponse {
    const arrPatch: Array<number> = value.path.map((path: string) => Number(path));
    return BestTradeResponse.fromPartial({
      path: arrPatch,
      result: value.result
    });
  }

  public Candidate(value: Record<string, any>): CandidateResponse {
    const stakesList: Array<CandidateResponse_Stake> = value.stakes.map((item: Record<string, any>) =>
      CandidateResponse_Stake.fromPartial({
        coin: this.coinByJson(item.coin),
        value: item.value,
        bipValue: item.bip_value,
        owner: item.owner
      })
    );

    return CandidateResponse.fromPartial({
      id: Number(value.id),
      rewardAddress: value.reward_address,
      ownerAddress: value.owner_address,
      controlAddress: value.control_address,
      totalStake: value.total_stake,
      publicKey: value.public_key,
      commission: Number(value.commission),
      minStake: value.min_stake || undefined,
      stakes: stakesList,
      status: Number(value.status),
      validator: value.validator,
      jailedUntil: Number(value.jailed_until),
      usedSlots: value.used_slots ? Number(value.used_slots) : undefined,
      uniqUsers: value.uniq_users ? Number(value.uniq_users) : undefined
    });
  }

  public Candidates(value: Record<string, any>): CandidatesResponse {
    const array: Array<CandidateResponse> = value.candidates.map((item: Record<string, any>) => this.Candidate(item));
    return CandidatesResponse.fromPartial({ candidates: array });
  }

  public Events(value: Record<string, any>): EventsResponse {
    return EventsResponse.fromPartial({
      events: value.events ?? []
    });
  }

  public LimitOrder(value: Record<string, any>): LimitOrderResponse {
    return LimitOrderResponse.fromPartial({
      id: Number(value.id),
      coinSell: this.coinByJson(value.coin_sell),
      coinBuy: this.coinByJson(value.coin_buy),
      wantSell: value.want_sell,
      wantBuy: value.want_buy,
      price: value.price,
      owner: value.owner,
      height: Number(value.height)
    });
  }

  public LimitOrders(value: Record<string, any>): LimitOrdersResponse {
    const orders: Array<LimitOrderResponse> = (value.orders ?? []).map((item: Record<string, any>) => this.LimitOrder(item));
    return LimitOrdersResponse.fromPartial({ orders: orders });
  }

  public SwapPool(value: Record<string, any>): SwapPoolResponse {
    return SwapPoolResponse.fromPartial({
      id: Number(value.id),
      price: value.price,
      amount0: value.amount0,
      amount1: value.amount1,
      liquidity: value.liquidity
    });
  }

  public SwapPools(value: Record<string, any>): SwapPoolsResponse {
    const pools: Array<SwapPoolsResponse_SwapPool> = (value.pools ?? []).map((item: Record<string, any>) => this.swapPoolByJson(item));
    return SwapPoolsResponse.fromPartial({ pools: pools });
  }

  private swapPoolByJson(value: Record<string, any>): SwapPoolsResponse_SwapPool {
    const ordersSell: Array<SwapPoolsResponse_SwapPool_LimitOrder> = (value.orders_sell ?? []).map((item: Record<string, any>) => this.swapPoolOrderByJson(item));
    const ordersBuy: Array<SwapPoolsResponse_SwapPool_LimitOrder> = (value.orders_buy ?? []).map((item: Record<string, any>) => this.swapPoolOrderByJson(item));

    return SwapPoolsResponse_SwapPool.fromPartial({
      id: Number(value.id),
      price: value.price,
      coin0: Number(value.coin0),
      coin1: Number(value.coin1),
      amount0: value.amount0,
      amount1: value.amount1,
      liquidity: value.liquidity,
      ordersSell: ordersSell,
      ordersBuy: ordersBuy
    });
  }

  private swapPoolOrderByJson(value: Record<string, any>): SwapPoolsResponse_SwapPool_LimitOrder {
    return SwapPoolsResponse_SwapPool_LimitOrder.fromPartial({
      id: Number(value.id),
      wantSell: value.want_sell,
      wantBuy: value.want_buy,
      price: value.price,
      owner: value.owner,
      height: Number(value.height)
    });
  }

  private coinByJson(coin: any): Coin {
    return Coin.fromPartial({ id: Number(coin.id), symbol: coin.symbol });
  }
}

export default JsonToGrpc;
