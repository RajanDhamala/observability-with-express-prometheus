import client from "prom-client";

//custom register 

client.collectDefaultMetrics();
const httpReqTotal = new client.Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests",
  labelNames: ["route", "statusCode"],
})

export { client, httpReqTotal }
