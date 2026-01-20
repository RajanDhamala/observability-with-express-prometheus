import { Customregister, client } from "./index.js";


//To count the no of errors that server throws and is labled
//by route & the statusCode of the res/error thown

const ErrorCounter = new client.Counter({
  name: "error_metrics_total",
  help: "Total number of application errors",
  labelNames: ["route", "statusCode"],
  registers: [Customregister],
});

export default ErrorCounter;
