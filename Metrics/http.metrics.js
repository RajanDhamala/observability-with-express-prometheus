import { client, Customregister } from "./index.js"


// fxn that return the metrics & is scraped by protmethous

const exposeMetrics = async (req, res) => {
  try {
    res.setHeader('Content-Type', Customregister.contentType);
    console.log("I'm scraping you btw");
    const metrics = Customregister.metrics();
    res.send(metrics);
  } catch (err) {
    console.error("Failed to scrape metrics:", err);
    res.status(500).send("Error collecting metrics");
  }
};
export default exposeMetrics
