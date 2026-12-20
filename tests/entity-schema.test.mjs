import assert from "node:assert/strict";
import test from "node:test";
import { brands } from "../app/data.js";
import { rootEntities, brandEntity, brandEntityId, brandProfileEntities, brandDirectoryEntities, mediaOrganizationId, organizationId, serializeEntitySchema } from "../app/entity-schema.js";

test("parent organization references eight distinct brand identities", () => {
  const org = rootEntities(brands)["@graph"][0];
  assert.equal(org["@id"],organizationId);
  assert.equal(org.brand.length,8);
  assert.equal(new Set(org.brand.map(b=>b["@id"])).size,8);
  assert.equal(org.subOrganization["@id"],mediaOrganizationId);
});
test("bilingual pages share entity identity but not page identity", () => {
  for(const brand of brands){
    const id=brandProfileEntities(brand,"id","Deskripsi")["@graph"];
    const en=brandProfileEntities(brand,"en","Description")["@graph"];
    assert.equal(id[0]["@id"],en[0]["@id"]);
    assert.notEqual(id[1]["@id"],en[1]["@id"]);
    assert.equal(en[1].mainEntity["@id"],brandEntityId(brand.slug));
  }
});
test("planned brands never claim active external platforms", () => {
  for(const brand of brands.filter(b=>b.status==="Direncanakan")){
    const entity=brandEntity(brand,"id","Planned initiative");
    assert.equal(entity["@type"],"Brand");
    assert.equal(entity.sameAs,undefined);
    assert.equal(entity.url,brand.slug==="merch"?"https://asakai.id/merch/en/":"https://asakai.id/id/brands/"+brand.slug+"/");
  }
});
test("social profiles belong to their own entity, not the parent", () => {
  for(const brand of brands.filter(b=>b.instagram)){
    assert.deepEqual(brandEntity(brand,"id",brand.desc).sameAs,[brand.instagram]);
  }
  assert.equal(rootEntities(brands)["@graph"][0].sameAs,undefined);
});
test("editorial entity is related to parent and has editorial policy", () => {
  const media=brandEntity(brands.find(b=>b.slug==="media"),"id","Editorial");
  assert.equal(media["@type"],"NewsMediaOrganization");
  assert.equal(media["@id"],mediaOrganizationId);
  assert.equal(media.parentOrganization["@id"],organizationId);
  assert.equal(media.publishingPrinciples,"https://asakai.id/media/id/editorial-policy/");
});
test("brand directory lists every brand and serializes safely",()=>{
  const graph=brandDirectoryEntities(brands,"en",{})["@graph"];
  assert.equal(graph.at(-1).mainEntity.itemListElement.length,8);
  assert.ok(!serializeEntitySchema({name:"</script>"}).includes("<"));
});
