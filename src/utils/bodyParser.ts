import { rejects } from "node:assert";
import { resolve } from "node:dns";
import type { IncomingMessage } from "node:http";

export default function parseRequestBody(req: IncomingMessage): Promise<any> {
  let reqBody = "";

  return new Promise((resolve, rejects) => {
    req.on("data", (c) => {
      reqBody += c;
    });

    req.on("end", () => {
      try {
        resolve(JSON.parse(reqBody));
      } catch (error) {
        rejects(error);
      }
    });
  });
}
