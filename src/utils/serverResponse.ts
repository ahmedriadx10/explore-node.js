import type { ServerResponse } from "node:http";

export default function serverResponse(res:ServerResponse,success:boolean,statusCode:number,message:string,data?:any,){


res.writeHead(statusCode,{'content-type':'application/json'})
res.end(JSON.stringify({
  message,
  data
}))

}