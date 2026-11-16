import type { IncomingMessage, ServerResponse } from "node:http";
import productService, {
  createNewProduct,
  updateExistingProduct,
} from "../services/product.service";
import serverResponse from "../utils/serverResponse";
import type { IProuduct } from "../types/prouductType";
import parseRequestBody from "../utils/bodyParser";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;
  const params = url?.split("/")[2];
  const productId = params && Number(params);

  if (url === "/products" && method === "GET") {
    const products = productService();
    // res.writeHead(200, { "content-type": "application/json" });
    // res.end(
    //   JSON.stringify({
    //     message: "Product data successfully retrived",
    //     data: products,
    //   }),
    // );
    serverResponse(
      res,
      true,
      200,
      "Product data retrived successfully",
      products,
    );
  } else if (url === "/products" && method === "POST") {
    try {
      const products = productService();
      const getParsedReqBody = await parseRequestBody(req);

      const newProduct = { id: Date.now(), ...getParsedReqBody };
      products.push(newProduct);

      createNewProduct(products);
      serverResponse(res, true, 201, "New Product inserted", newProduct);
    } catch (e) {
      serverResponse(res, false, 500, "Internal server error!");
    }
  } else if (method === "GET" && productId) {
    const products = productService();
    const wantedProduct = products.find((x: IProuduct) => x.id === productId);

    if (!wantedProduct) {
      return serverResponse(res, false, 404, "Product not found");
    }
    serverResponse(
      res,
      true,
      200,
      "Product data retrived successfully",
      wantedProduct,
    );
  } else if (method === "PUT" && productId) {
    try {
      const products = productService();
      const getParsedReqBody = await parseRequestBody(req);

      const findNeedProductIndex = products.findIndex(
        (p: IProuduct) => p.id === productId,
      );

      if (findNeedProductIndex < 0) {
        return serverResponse(res, false, 404, "Product not found");
      }

      products[findNeedProductIndex] = { id: productId, ...getParsedReqBody };

      updateExistingProduct(products);

      serverResponse(
        res,
        true,
        200,
        "Product updated successfully",
        products[findNeedProductIndex],
      );

      // serverResponse(res, true, 201, "New Product inserted", newProduct);
    } catch (e) {
      serverResponse(res, false, 500, "Internal server error!");
    }
  }
  else if(method==='DELETE' && productId){
  try {
      const products = productService();


      const findNeedProductIndex = products.findIndex(
        (p: IProuduct) => p.id === productId,
      );

      if (findNeedProductIndex < 0) {
        return serverResponse(res, false, 404, "Product not found");
      }

      products.splice(findNeedProductIndex,1)
   

      updateExistingProduct(products);

      serverResponse(
        res,
        true,
        200,
        "Product deleted successfully",
    
      );

      // serverResponse(res, true, 201, "New Product inserted", newProduct);
    } catch (e) {
      serverResponse(res, false, 500, "Internal server error!");
    }


  }
};

export default productController;
