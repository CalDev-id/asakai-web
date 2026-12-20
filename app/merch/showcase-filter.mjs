
export function collectionStyles(items) {
 return [...new Set(items.map(p=>p.vibe).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
}
export function filterCollection(items,{search="",style="all",sort="featured"}={}) {
 const query=search.trim().toLocaleLowerCase();
 const result=items.filter(p=>(style==="all"||p.vibe===style)&&(!query||[p.name,p.vibe,p.id,p.en].join(" ").toLocaleLowerCase().includes(query)));
 if(sort==="name-asc") return result.sort((a,b)=>a.name.localeCompare(b.name));
 if(sort==="name-desc") return result.sort((a,b)=>b.name.localeCompare(a.name));
 return result;
}
