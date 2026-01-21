import { client } from "./index.js";

//histogram bucket to mesure the time for the crud 
const DbMetrics = new client.Histogram({
  name: "db_metrics",
  help: "Timie spent executing db query",
  labelNames: ["operation", "route"],// insert, delete, get
  buckets: [0.01, 0.05, 0.1, 0.3, 0.5, 1, 2],
  register: client.register
})

// to measure the no of current active requsts to db 
const activeDbNumber = new client.Gauge({
  name: "active_db_requests_numbers",
  help: "counter to observe no of active db requests",
  labelNames: ["operation", "route"],
  register: client.register
})


export { DbMetrics, activeDbNumber }
