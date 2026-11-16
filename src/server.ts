import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import routeHandler from "./routes/route";

import dotenv from "dotenv";

dotenv.config();
const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    routeHandler(req, res);
  },
);

server.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
