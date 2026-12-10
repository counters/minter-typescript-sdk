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
  NetInfoResponse,
  NetInfoResponse_Peer,
  NetInfoResponse_Peer_ConnectionStatus,
  NetInfoResponse_Peer_ConnectionStatus_Channel,
  NetInfoResponse_Peer_ConnectionStatus_Monitor,
  NodeInfo,
  NodeInfo_Other,
  NodeInfo_ProtocolVersion,
  PriceCommissionResponse,
  StatusResponse,
  SwapPoolResponse,
  SwapPoolsResponse,
  SwapPoolsResponse_SwapPool,
  SwapPoolsResponse_SwapPool_LimitOrder,
  ValidatorsResponse,
  ValidatorsResponse_Result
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

  public Status(value: Record<string, any>): StatusResponse {
    return StatusResponse.fromPartial({
      version: value.version,
      network: value.network,
      initialHeight: Number(value.initial_height),
      latestBlockHash: value.latest_block_hash,
      latestAppHash: value.latest_app_hash,
      latestBlockHeight: Number(value.latest_block_height),
      latestBlockTime: value.latest_block_time,
      keepLastStates: Number(value.keep_last_states),
      totalSlashed: value.total_slashed,
      currentEmission: value.current_emission,
      catchingUp: value.catching_up,
      publicKey: value.public_key,
      nodeId: value.node_id,
      moniker: value.moniker
    });
  }

  public NetInfo(value: Record<string, any>): NetInfoResponse {
    const peers: Array<NetInfoResponse_Peer> = (value.peers ?? []).map((item: Record<string, any>) => this.netInfoPeerByJson(item));
    return NetInfoResponse.fromPartial({
      listening: value.listening,
      listeners: value.listeners ?? [],
      countPeers: Number(value.count_peers),
      peers: peers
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

  public Validators(value: Record<string, any>): ValidatorsResponse {
    const validators: Array<ValidatorsResponse_Result> = (value.validators ?? []).map((item: Record<string, any>) =>
      ValidatorsResponse_Result.fromPartial({
        publicKey: item.public_key,
        votingPower: Number(item.voting_power)
      })
    );
    return ValidatorsResponse.fromPartial({ validators: validators });
  }

  public PriceCommission(value: Record<string, any>): PriceCommissionResponse {
    return PriceCommissionResponse.fromPartial({
      coin: this.coinByJson(value.coin),
      payloadByte: value.payload_byte,
      send: value.send,
      buyBancor: value.buy_bancor,
      sellBancor: value.sell_bancor,
      sellAllBancor: value.sell_all_bancor,
      buyPoolBase: value.buy_pool_base,
      buyPoolDelta: value.buy_pool_delta,
      sellPoolBase: value.sell_pool_base,
      sellPoolDelta: value.sell_pool_delta,
      sellAllPoolBase: value.sell_all_pool_base,
      sellAllPoolDelta: value.sell_all_pool_delta,
      createTicker3: value.create_ticker3,
      createTicker4: value.create_ticker4,
      createTicker5: value.create_ticker5,
      createTicker6: value.create_ticker6,
      createTicker710: value.create_ticker7_10,
      createCoin: value.create_coin,
      createToken: value.create_token,
      recreateCoin: value.recreate_coin,
      recreateToken: value.recreate_token,
      declareCandidacy: value.declare_candidacy,
      delegate: value.delegate,
      unbond: value.unbond,
      redeemCheck: value.redeem_check,
      setCandidateOn: value.set_candidate_on,
      setCandidateOff: value.set_candidate_off,
      createMultisig: value.create_multisig,
      multisendBase: value.multisend_base,
      multisendDelta: value.multisend_delta,
      editCandidate: value.edit_candidate,
      setHaltBlock: value.set_halt_block,
      editTickerOwner: value.edit_ticker_owner,
      editMultisig: value.edit_multisig,
      editCandidatePublicKey: value.edit_candidate_public_key,
      createSwapPool: value.create_swap_pool,
      addLiquidity: value.add_liquidity,
      removeLiquidity: value.remove_liquidity,
      editCandidateCommission: value.edit_candidate_commission,
      mintToken: value.mint_token,
      burnToken: value.burn_token,
      voteCommission: value.vote_commission,
      voteUpdate: value.vote_update,
      failedTx: value.failed_tx,
      addLimitOrder: value.add_limit_order,
      removeLimitOrder: value.remove_limit_order,
      moveStake: value.move_stake,
      lockStake: value.lock_stake,
      lock: value.lock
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

  private netInfoPeerByJson(value: Record<string, any>): NetInfoResponse_Peer {
    return NetInfoResponse_Peer.fromPartial({
      latestBlockHeight: value.latest_block_height == null ? undefined : Number(value.latest_block_height),
      nodeInfo: value.node_info ? this.nodeInfoByJson(value.node_info) : undefined,
      isOutbound: value.is_outbound,
      connectionStatus: value.connection_status ? this.netInfoConnectionStatusByJson(value.connection_status) : undefined,
      remoteIp: value.remote_ip
    });
  }

  private nodeInfoByJson(value: Record<string, any>): NodeInfo {
    return NodeInfo.fromPartial({
      protocolVersion: value.protocol_version
        ? NodeInfo_ProtocolVersion.fromPartial({
            p2p: Number(value.protocol_version.p2p),
            block: Number(value.protocol_version.block),
            app: Number(value.protocol_version.app)
          })
        : undefined,
      id: value.id,
      listenAddr: value.listen_addr,
      network: value.network,
      version: value.version,
      channels: value.channels,
      moniker: value.moniker,
      other: value.other ? NodeInfo_Other.fromPartial({ txIndex: value.other.tx_index, rpcAddress: value.other.rpc_address }) : undefined
    });
  }

  private netInfoConnectionStatusByJson(value: Record<string, any>): NetInfoResponse_Peer_ConnectionStatus {
    const channels: Array<NetInfoResponse_Peer_ConnectionStatus_Channel> = (value.channels ?? []).map((item: Record<string, any>) => this.netInfoChannelByJson(item));
    return NetInfoResponse_Peer_ConnectionStatus.fromPartial({
      duration: Number(value.duration),
      SendMonitor: value.SendMonitor ? this.netInfoMonitorByJson(value.SendMonitor) : undefined,
      RecvMonitor: value.RecvMonitor ? this.netInfoMonitorByJson(value.RecvMonitor) : undefined,
      channels: channels
    });
  }

  private netInfoMonitorByJson(value: Record<string, any>): NetInfoResponse_Peer_ConnectionStatus_Monitor {
    return NetInfoResponse_Peer_ConnectionStatus_Monitor.fromPartial({
      active: value.active,
      start: value.start,
      duration: Number(value.duration),
      idle: Number(value.idle),
      bytes: Number(value.bytes),
      samples: Number(value.samples),
      instRate: Number(value.inst_rate),
      curRate: Number(value.cur_rate),
      avgRate: Number(value.avg_rate),
      peakRate: Number(value.peak_rate),
      bytesRem: Number(value.bytes_rem),
      timeRem: Number(value.time_rem),
      progress: Number(value.progress)
    });
  }

  private netInfoChannelByJson(value: Record<string, any>): NetInfoResponse_Peer_ConnectionStatus_Channel {
    return NetInfoResponse_Peer_ConnectionStatus_Channel.fromPartial({
      id: Number(value.id),
      sendQueueCapacity: Number(value.send_queue_capacity),
      sendQueueSize: Number(value.send_queue_size),
      priority: Number(value.priority),
      recentlySent: Number(value.recently_sent)
    });
  }

  private coinByJson(coin: any): Coin {
    return Coin.fromPartial({ id: Number(coin.id), symbol: coin.symbol });
  }
}

export default JsonToGrpc;
