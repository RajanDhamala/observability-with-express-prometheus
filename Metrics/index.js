import client from "prom-client";

//custom register 
const Customregister = new client.Registry();
client.collectDefaultMetrics({ register: Customregister });

export { client, Customregister }
