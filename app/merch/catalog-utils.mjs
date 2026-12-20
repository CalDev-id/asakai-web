
export function publishedProducts(items) {
 return items.filter(p => p && p.status === "published" && typeof p.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)
  && typeof p.name === "string" && p.name.trim() && Number.isInteger(p.price) && p.price > 0
  && Array.isArray(p.images) && p.images.length > 0 && p.images.every(i => typeof i === "string" && /^\/merch\/products\/[a-zA-Z0-9_./-]+\.(?:webp|jpg|jpeg|png)$/i.test(i) && !i.includes(".."))
  && Array.isArray(p.sizes) && p.sizes.length > 0 && p.sizes.every(s => typeof s === "string" && s.trim())
  && typeof p.category === "string" && p.category.trim()
  && typeof p.descriptionId === "string" && p.descriptionId.trim()
  && typeof p.descriptionEn === "string" && p.descriptionEn.trim()
  && ["ready", "preorder", "soldout"].includes(p.availability));
}
export const rupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
export function filterProducts(items,query,category) {
 const q=query.trim().toLocaleLowerCase();
 return items.filter(p=>(category==="all"||p.category===category)&&(!q||[p.name,p.category,p.descriptionId,p.descriptionEn].join(" ").toLocaleLowerCase().includes(q)));
}
