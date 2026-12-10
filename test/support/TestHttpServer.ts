import * as http from "http";
import { AddressInfo } from "net";

export type TestHttpRequest = {
  method: string | undefined;
  url: string | undefined;
  headers: http.IncomingHttpHeaders;
};

export type TestHttpServerOptions = {
  delayMs?: number;
  body?: unknown;
};

class TestHttpServer {
  private server: http.Server;
  private timers = new Set<NodeJS.Timeout>();
  private port = 0;

  public readonly requests: TestHttpRequest[] = [];

  constructor(private readonly options: TestHttpServerOptions = {}) {
    this.server = http.createServer((request, response) => {
      this.requests.push({ method: request.method, url: request.url, headers: request.headers });
      const timer = setTimeout(() => {
        response.writeHead(200, { "Content-Type": "application/json" });
        response.end(JSON.stringify(this.options.body ?? {}));
      }, this.options.delayMs ?? 0);
      timer.unref();
      this.timers.add(timer);
    });
  }

  public async start(): Promise<this> {
    await new Promise<void>((resolve, reject) => {
      this.server.once("error", reject);
      this.server.listen(0, "127.0.0.1", () => resolve());
    });
    this.port = (this.server.address() as AddressInfo).port;
    return this;
  }

  public get raw(): string {
    return `http://127.0.0.1:${this.port}/v2/`;
  }

  public async stop(): Promise<void> {
    this.timers.forEach(timer => clearTimeout(timer));
    this.timers.clear();
    this.server.closeAllConnections();
    await new Promise<void>((resolve, reject) => {
      this.server.close(error => (error ? reject(error) : resolve()));
    });
  }
}

export default TestHttpServer;
