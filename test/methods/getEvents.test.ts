import Config from "./../Config";
import MinterApi from "../../src";
import { EventsRequest } from "../../src/generated/proto/resources";
import { EventCaseSource, FileEventCaseSource } from "../support/EventCases";

const NETWORK = "minter-mainnet-5";
const CHECK_ALL = process.env.EVENTS_CHECK_ALL === "1";
const TEST_TIMEOUT = 120000;

const eventCaseSource: EventCaseSource = new FileEventCaseSource(NETWORK);
const eventCases = eventCaseSource.getCases(CHECK_ALL);

test.each(eventCases)(
  "MinterApi().getEventsGrpc() height=$height",
  async ({ height, types }) => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const grpcResult = await grpcMinterApi.getEventsGrpc(height, null, 60000);
    const httpResult = await httpMinterApi.getEventsGrpc(height, null, 60000);

    expect(grpcResult).toEqual(httpResult);
    for (const type of types) {
      expect(httpResult.events.some(event => event.type === type)).toBe(true);
    }
  },
  TEST_TIMEOUT
);

test(
  "MinterApi().getEventsGrpcByRequest() with search",
  async () => {
    const config = new Config();
    const grpcMinterApi = new MinterApi(config.grpcOptions);
    const httpMinterApi = new MinterApi(null, config.httpOptions);

    const unbondCase = eventCases.find(eventCase => eventCase.types.includes("minter/UnbondEvent"));
    expect(unbondCase).toBeDefined();

    const allEvents = await grpcMinterApi.getEventsGrpc(unbondCase!.height, null, 60000);
    const address = allEvents.events.find(event => event.type === "minter/UnbondEvent")?.value?.address;
    expect(typeof address).toBe("string");

    const request = EventsRequest.fromPartial({ height: unbondCase!.height, search: [address] });
    const grpcResult = await grpcMinterApi.getEventsGrpcByRequest(request, 60000);
    const httpResult = await httpMinterApi.getEventsGrpcByRequest(request, 60000);

    expect(grpcResult).toEqual(httpResult);
    expect(grpcResult.events.length).toBeGreaterThan(0);
    expect(grpcResult.events.some(event => event.value?.address === address)).toBe(true);
  },
  TEST_TIMEOUT
);
