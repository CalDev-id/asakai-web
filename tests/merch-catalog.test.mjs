import test from "node:test";
import assert from "node:assert/strict";
import {publishedProducts,filterProducts,rupiah} from "../app/merch/catalog-utils.mjs";
const p={status:"published",slug:"graphic-tee",name:"Graphic Tee",price:129000,images:["/merch/products/tee.webp"],sizes:["M","L"],category:"T-shirt",descriptionId:"Kaos katun",descriptionEn:"Cotton tee",availability:"ready"};
test("catalog only publishes complete confirmed data and local product images",()=>{
 assert.deepEqual(publishedProducts([p,{...p,status:"draft"},{...p,price:0},{...p,images:["https://example.com/x.jpg"]},{...p,images:["/merch/products/../bad.jpg"]},{...p,sizes:[]}]),[p]);
});
test("catalog search and category combine, prices use IDR",()=>{
 assert.equal(filterProducts([p],"KATUN","T-shirt").length,1);
 assert.equal(filterProducts([p],"KATUN","Other").length,0);
 assert.match(rupiah(129000),/129\.000/);
});
