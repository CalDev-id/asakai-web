import assert from "node:assert/strict";
import test from "node:test";
import { breadcrumbSchema, serializeBreadcrumb } from "../app/breadcrumb-schema.js";

test("breadcrumb uses canonical URLs and contiguous positions", () => {
  const items = [{name:"Asakai",url:"https://asakai.id/id/"},{name:"Brand Kami",url:"https://asakai.id/id/brands/"},{name:"Websekai",url:"https://asakai.id/id/brands/websekai/"}];
  const data=breadcrumbSchema(items);
  assert.equal(data["@type"],"BreadcrumbList");
  assert.deepEqual(data.itemListElement.map(x=>x.position),[1,2,3]);
  assert.deepEqual(data.itemListElement.map(x=>x.item),items.map(x=>x.url));
});
test("breadcrumb safely serializes editor-provided titles", () => {
  const items=[{name:"</script>",url:"https://asakai.id/media/id/"}];
  const result=serializeBreadcrumb(items);
  assert.ok(!result.includes("<"));
  assert.equal(JSON.parse(result).itemListElement[0].name,items[0].name);
});
