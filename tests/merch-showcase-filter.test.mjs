import test from "node:test";
import assert from "node:assert/strict";
import {collectionStyles,filterCollection} from "../app/merch/showcase-filter.mjs";
const items=[{name:"Zeta",vibe:"MANGA",id:"hujan",en:"rain"},{name:"Alpha",vibe:"CYBER",id:"kota",en:"city"},{name:"Beta",vibe:"MANGA",id:"kucing",en:"cat"}];
test("styles are unique and collected from available designs",()=>assert.deepEqual(collectionStyles(items),["CYBER","MANGA"]));
test("search and style combine and filter bilingual descriptions",()=>{
 assert.deepEqual(filterCollection(items,{search:" HUJAN ",style:"MANGA"}).map(p=>p.name),["Zeta"]);
 assert.equal(filterCollection(items,{search:"rain",style:"CYBER"}).length,0);
});
test("sorts by name without changing original featured order",()=>{
 assert.deepEqual(filterCollection(items,{sort:"name-asc"}).map(p=>p.name),["Alpha","Beta","Zeta"]);
 assert.deepEqual(filterCollection(items,{sort:"name-desc"}).map(p=>p.name),["Zeta","Beta","Alpha"]);
 assert.deepEqual(filterCollection(items).map(p=>p.name),["Zeta","Alpha","Beta"]);
});
