import { IncomingMessage, ServerResponse } from "http";
import productController from "../controllers/product.controllers";
const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  if (url === "/" && method === "GET") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ message: "Welcome to root API endpoint" }));
  } else if (url?.startsWith("/products")) {
    productController(req, res);
  } else {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "API route does not exist.",
        workingDir: process.cwd(),
      }),
    );
  }
};

export default routeHandler;
