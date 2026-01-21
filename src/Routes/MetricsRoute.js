import { Router } from "express";
import { createUser, getUser } from "../Controllers/MetricsContoller.js";

const MetricsRoutes = Router()

MetricsRoutes.get("/", (req, res) => {

  return res.send("metrics route is up and running")
})
MetricsRoutes.post("/create", createUser)

MetricsRoutes.get("/usrData/:email", getUser)


export default MetricsRoutes
