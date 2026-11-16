import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { IProuduct } from "../types/prouductType";

const filePath = path.join(process.cwd(), "./src/database/db.json");

const productService = () => {
  const products = readFileSync(filePath, "utf-8");

  return JSON.parse(products);
};

export default productService;

export const createNewProduct = (productsData: IProuduct[]) => {
  writeFileSync(filePath, JSON.stringify(productsData));
};


export const updateExistingProduct=(products:IProuduct[])=>{
  writeFileSync(filePath, JSON.stringify(products));




}


