import { dbErrors } from "./metrics.js";
import { Prisma } from "@prisma/client";

export function dbErrorMiddleware(err, req, res, next) {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    dbErrors.inc({
      operation: err.meta?.target?.[0] || "unknown",
      route: req.route?.path || req.path
    });
  }

  else if (err.name === "MongoServerError") {
    dbErrors.inc({
      operation: "mongoose",
      route: req.route?.path || req.path
    });
  }

  next(err);
}
