# Minter TypeScript SDK

The SDK is written in TypeScript with native gRPC transport support (excluding the browser). Suitable for creating WEB 3.0 applications, console and desktop applications.

## Install

```shell
yarn add minter-typescript-sdk@github:counters/minter-typescript-sdk
# or
yarn add minter-typescript-sdk
# or
npm install counters/minter-typescript-sdk 
# or
npm install minter-typescript-sdk
```

## Init

### Http/Https transport

```ts
import MinterApi, { HttpOptions } from "minter-typescript-sdk";

const httpOptions: HttpOptions = {
  raw: "http://minter-api:8843/v2/",
  timeout: null,
  headers: [{ Authorization: "Bearer eyJh___" }]
};
const minterApi = new MinterApi(null, httpOptions);
```

`timeout` is in milliseconds. It is used for every HTTP request and can be overridden per call.

### Import for browser (optional)

```ts
import MinterApi, { HttpOptions } from "minter-typescript-sdk/lib/browser";
```

### gRPC transport

```ts
import MinterApi, { GrpcOptions } from "minter-typescript-sdk";

const grpcOptions: GrpcOptions = { hostname: "minter-api", port: 8842, deadline: 2500, useTransportSecurity: false };
const minterApi = new MinterApi(grpcOptions);
```

`deadline` is in milliseconds, same as the HTTP `timeout`, and can be overridden per call.

## Methods

All methods work over both transports. The `deadline` argument is in milliseconds and falls back to `httpOptions.timeout` / `grpcOptions.deadline`.

| Method | Purpose |
| --- | --- |
| `getCoinInfoGrpc(symbol, height?, deadline?)` | Coin info by symbol |
| `getCoinInfoByIdGrpc(id, height?, deadline?)` | Coin info by ID |
| `getPriceCommissionGrpc(height?, deadline?)` | Commission prices |
| `getValidatorsGrpc(height?, deadline?)` | Active validators |
| `getStatusGrpc(deadline?)` | Node status |
| `getNetInfoGrpc(deadline?)` | Network info and peers |
| `getAddressGrpc(address, delegated?, height?, deadline?)` | Balances and transaction count |
| `estimateCoinSellGrpc(coinToSell, valueToSell, coinToBuy?, coinIdCommission?, swapFrom?, route?, height?, deadline?)` | Estimate sell result |
| `getBestTradeGrpc(sellCoin, amount, buyCoin, type, maxDepth?, height?, deadline?)` | Best trade route |
| `getCandidateGrpc(publicKey, notShowStakes?, height?, deadline?)` | Candidate info |
| `getCandidatesGrpc(includeStakes?, notShowStakes?, status?, height?, deadline?)` | Candidate list |
| `getEventsGrpc(height, search?, deadline?)` | Events at height |
| `getLimitOrderGrpc(orderId, height?, deadline?)` | Limit order by ID |
| `getLimitOrdersGrpc(ids, height?, deadline?)` | Limit orders by IDs |
| `getSwapPoolGrpc(coin0, coin1, height?, deadline?)` | Swap pool |
| `getSwapPoolsGrpc(height?, orders?, deadline?)` | Swap pools |
| `getSwapPoolProviderGrpc(coin0, coin1, provider, height?, deadline?)` | Swap pool provider |

Every method also has a request-object variant: `getXxxGrpcByRequest(request, deadline?)`. Exceptions: `getCoinInfoByRequest` and `estimateCoinSellByRequest`.

### Example

```ts
import MinterApi, { Resources } from "minter-typescript-sdk";

const coinInfo = await minterApi.getCoinInfoGrpc("COUNTER");
console.info(coinInfo);

const bestTrade = await minterApi.getBestTradeGrpc(3757, 100.0, 1902, Resources.BestTradeRequest_Type.input);
console.info(bestTrade); // { path: [3757, 1902], result: "7929802038004399105" }
```

![Minter TypeScript SDK code completion](sdk-code-completion.png "Minter TypeScript SDK code completion")

### Advanced usage

```ts
import MinterApi, { ConvertAmount, Resources } from "minter-typescript-sdk";

const convertAmount = new ConvertAmount();

minterApi
  .getBestTradeGrpc(1902, 1.0, 0, Resources.BestTradeRequest_Type.input, null, null, null)
  .then(value => {
    console.info(value); // { path: [1902, 0], result: "10838518193168082966333" }
    console.info(convertAmount.toBip(value.result)); // 10838.518193168084
  })
  .catch(error => console.error(error));
```

## Utils

### ConvertAmount

```ts
const convertAmount = new ConvertAmount();
console.info(convertAmount.toBip("1000000000000000000")); // 1.0
console.info(convertAmount.toPip(1.0)); // 1000000000000000000
```
