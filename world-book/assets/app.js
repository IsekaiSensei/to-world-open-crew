(() => {
"use strict";
const $=id=>document.getElementById(id);
const view=$("view"),crumb=$("breadcrumbs"),search=$("search-input"),suggest=$("search-suggestions");
let db=null,active=null;

function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function link(text,href,cls){const a=el("a",cls,text);a.href=href;return a}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function findArticle(id){return db.articles.find(a=>a.id===id)}
function findCategory(id){return db.categories.find(c=>c.id===id)}
function catsFor(a){return (a.categories||[]).map(findCategory).filter(Boolean)}
function setCrumb(parts){crumb.replaceChildren();parts.forEach((p,i)=>{if(i)crumb.append(" › ");crumb.append(p.href?link(p.text,p.href):document.createTextNode(p.text))})}
function statusClass(s){return s==="Canon"?"canon":s==="Owner Reconstruction"?"owner":s==="Proposal"?"proposal":s==="Open Question"?"open":""}
function statusTag(s){return el("span","tag "+statusClass(s),s||"Unclassified")}
function metaLink(text,url){if(!url)return null;const a=link(text,url);a.target="_blank";a.rel="noopener noreferrer";return a}
function renderHome(){
 active=null;history.replaceState({route:"home"},"","#/");setCrumb([{text:"TO WORLD Wiki"}]);view.replaceChildren();
 const home=el("section","home");
 home.append(el("div","status-row", "THE SHARED WORLD · PUBLIC ENCYCLOPEDIA"));
 home.append(el("h1","","Welcome to TO WORLD Wiki"));
 home.append(el("p","sub","Browse the connected world, follow source records, and find the next page through search. The wiki structure is ready to grow as recovered material is added."));
 const featured=el("div","cards");
 db.articles.filter(a=>a.featured).forEach(a=>featured.append(articleCard(a)));
 home.append(el("h2","","Featured articles"),featured);
 home.append(el("h2","","Browse by category"));
 const grid=el("div","category-grid");
 db.categories.sort((a,b)=>(a.order||0)-(b.order||0)).forEach(c=>grid.append(categoryCard(c)));
 home.append(grid);
 const note=el("p","sub","Article text is loaded from its maintained source. Provenance describes where material came from; the visible status describes how it is currently treated in this wiki.");
 home.append(note);view.append(home);
}
function articleCard(a){const c=el("a","card","");c.href="#/article/"+a.id;c.append(el("strong","",a.title),el("p","",a.summary),statusTag(a.status));return c}
function categoryCard(c){
 const a=el("a","category-card","");a.href="#/category/"+c.id;
 a.append(el("h2","",c.title),el("p","",c.description));
 const n=(c.article_ids||[]).length;
 a.append(el("small","",n===0?"Ready for its first entry":n+" article"+(n===1?"":"s")));
 return a;
}
function allPages(){
 setCrumb([{text:"TO WORLD Wiki",href:"#/"} ,{text:"All pages"}]);view.replaceChildren();
 const section=el("section","article");section.append(el("h1","","All pages"),el("p","sub",db.articles.length+" article records in the public index."));
 const list=el("ol","list-columns");
 [...db.articles].sort((a,b)=>a.title.localeCompare(b.title)).forEach(a=>{const li=el("li","");li.append(link(a.title,"#/article/"+a.id));list.append(li)});
 section.append(list);view.append(section);
 history.replaceState({route:"all"},"","#/all");
}
function categories(){
 setCrumb([{text:"TO WORLD Wiki",href:"#/"},{text:"Categories"}]);view.replaceChildren();
 const section=el("section","article");section.append(el("h1","","Categories"),el("p","sub","Browse topics. Empty categories are intentional shelves ready for recovered material."));
 const grid=el("div","category-grid");
 db.categories.sort((a,b)=>(a.order||0)-(b.order||0)).forEach(c=>grid.append(categoryCard(c)));
 section.append(grid);view.append(section);history.replaceState({route:"categories"},"","#/categories");
}
function categoryPage(id){
 const c=findCategory(id);if(!c)return categories();
 setCrumb([{text:"TO WORLD Wiki",href:"#/"},{text:"Categories",href:"#/categories"},{text:c.title}]);view.replaceChildren();
 const sec=el("section","article");sec.append(el("h1","",c.title),el("p","sub",c.description));
 const items=db.articles.filter(a=>(a.categories||[]).includes(id));
 if(!items.length)sec.append(el("div","empty","This shelf is ready for its first article. Add one JSON record to world-book/data/articles/ and rebuild the index. No navigation edits required."));
 else{const grid=el("div","cards");items.forEach(a=>grid.append(articleCard(a)));sec.append(grid)}
 view.append(sec);history.replaceState({route:"category",id},"","#/category/"+id);
}
function gallery(){
 setCrumb([{text:"TO WORLD Wiki",href:"#/"},{text:"Art gallery"}]);view.replaceChildren();
 const sec=el("section","article");sec.append(el("h1","","Art & Reference Gallery"),el("p","sub","A source-linked collection. Each image record carries its title, rights/provenance state, source and retrieval path."));
 const items=db.gallery||[];
 if(!items.length)sec.append(el("div","empty","The gallery is ready. Add one JSON record to world-book/data/gallery/ when an approved asset is recovered."));
 else items.forEach(item=>{
   const card=el("section","panel");
   card.append(el("h2","",item.title),el("p","",item.description||""),statusTag(item.status));
   if(item.image_url){const img=el("img","gallery-image");img.src=item.image_url;img.alt=item.alt||item.title;card.append(el("div","gallery-frame").appendChild(img).parentNode)}
   else card.append(el("div","empty","Image source not connected in this public branch yet. The downloadable local preview includes the owner-supplied cover artwork."));
   const meta=el("p","gallery-meta","Provenance: "+(item.provenance||"Not recorded")+" · Source: "+(item.source||"Not recorded"));
   card.append(meta);sec.append(card);
 });
 view.append(sec);history.replaceState({route:"gallery"},"","#/gallery");
}
function sourceStatus(){
 setCrumb([{text:"TO WORLD Wiki",href:"#/"},{text:"Source status guide"}]);view.replaceChildren();
 const sec=el("section","article");sec.append(el("h1","","Source status & provenance"),el("p","sub","Visible status and provenance are separate fields. The status shows current treatment; provenance tells readers where the information came from."));
 const defs=[
 ["Canon","Established source-backed canon or technical standard for its stated scope."],
 ["Owner Reconstruction","An indexed or reconstructed entry assembled from owner-supplied source records. It does not imply the private source text has been republished."],
 ["Proposal","A proposed direction. It is not canon."],
 ["Open Question","An unresolved point, missing original or incomplete evidence."]
 ];
 defs.forEach(([t,d])=>{const box=el("section","panel");box.append(statusTag(t),el("p","",d));sec.append(box)});
 sec.append(el("p","sub","Provenance labels are kept in the underlying JSON record, including OWNER-STATED, OWNER-SUPPLIED, OWNER-APPROVED, ASSISTANT-PROPOSED, INFERENCE, UNVERIFIED and SUPERSEDED. Do not infer approval from repetition or silence."));
 view.append(sec);history.replaceState({route:"status"},"","#/source-status");
}
function recent(){
 setCrumb([{text:"TO WORLD Wiki",href:"#/"},{text:"Recent changes"}]);view.replaceChildren();
 const sec=el("section","article");sec.append(el("h1","","Recent changes"),el("p","sub","Repository history remains the authoritative revision log."));
 const p=el("p","");p.append(metaLink("Open repository commit history ↗","https://github.com/IsekaiSensei/to-world-open-crew/commits/main"));sec.append(p);
 const cards=el("div","cards");db.articles.filter(a=>a.history_url).forEach(a=>{const card=el("section","card");card.append(el("strong","",a.title),metaLink("View page history ↗",a.history_url));cards.append(card)});sec.append(cards);view.append(sec);history.replaceState({route:"recent"},"","#/recent");
}
function inline(s){
 return s.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
 .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
 .replace(new RegExp(String.fromCharCode(96)+"([^"+String.fromCharCode(96)+"]+)"+String.fromCharCode(96),"g"),"<code>$1</code>");
}
function markdown(md){
 let out=[],para=[],list=null,code=false,codeLines=[];
 const flush=()=>{if(para.length){out.push("<p>"+inline(esc(para.join(" ")))+"</p>");para=[]}if(list){out.push("<"+list.type+">"+list.items.map(x=>"<li>"+inline(esc(x))+"</li>").join("")+"</"+list.type+">");list=null}};
 for(const line of String(md).replace(/\r/g,"").split("\n")){
  if(line.startsWith("```")){flush();if(code){out.push("<pre><code>"+esc(codeLines.join("\n"))+"</code></pre>");codeLines=[];code=false}else code=true;continue}
  if(code){codeLines.push(line);continue}
  if(!line.trim()){flush();continue}
  const h=line.match(/^(#{1,4})\s+(.+)$/);
  if(h){flush();let lvl=Math.max(2,h[1].length);out.push("<h"+lvl+">"+inline(esc(h[2]))+"</h"+lvl+">");continue}
  if(/^\s*[-*+]\s+/.test(line)){if(!list)list={type:"ul",items:[]};para.length&&flush();list.items.push(line.replace(/^\s*[-*+]\s+/,""));continue}
  if(/^\s*\d+\.\s+/.test(line)){if(!list)list={type:"ol",items:[]};para.length&&flush();list.items.push(line.replace(/^\s*\d+\.\s+/,""));continue}
  if(line.startsWith(">")){flush();out.push("<blockquote>"+inline(esc(line.slice(1).trim()))+"</blockquote>");continue}
  para.push(line.trim());
 }
 flush();if(code)out.push("<pre><code>"+esc(codeLines.join("\n"))+"</code></pre>");
 return out.join("\n");
}
async function articlePage(id){
 const a=findArticle(id);if(!a){allPages();return}
 active=id;setCrumb([{text:"TO WORLD Wiki",href:"#/"},...catsFor(a).map(c=>({text:c.title,href:"#/category/"+c.id})),{text:a.title}]);
 view.replaceChildren(el("div","loading","Loading source…"));
 const sec=el("section","article"),head=el("div","article-head");
 head.append(el("h1","",a.title),statusTag(a.status));sec.append(head,el("p","sub",a.summary));
 const tools=el("div","tools");
 if(a.source_url)tools.append(metaLink("View source ↗",a.source_url));
 if(a.history_url)tools.append(metaLink("Page history ↗",a.history_url));
 tools.append(el("span","", "ID: "+a.id));sec.append(tools);
 if(a.body==="chapter-index"){
   const data=await fetch("data/world-bible-chapters.json").then(r=>r.json());
   const p=el("p","",data.source_note);sec.append(p);
   const list=el("ol","");data.chapters.forEach(ch=>{const li=el("li","");li.append(document.createTextNode(ch.title+" "),el("small","",ch.id));list.append(li)});sec.append(list);
   sec.append(metaLink("Open owner-controlled World Bible ↗",data.source_url));
 } else if(a.source_url){
   try{
    const res=await fetch(a.source_url,{cache:"no-cache"});
    if(!res.ok)throw new Error("HTTP "+res.status);
    const raw=await res.text();
    const body=el("div","article-body");
    if(a.format==="json"){const pre=el("pre","");pre.textContent=JSON.stringify(JSON.parse(raw),null,2);body.append(pre)}
    else body.innerHTML=markdown(raw);
    sec.append(body);
   }catch(e){
    const msg=el("div","empty","The source could not be loaded in this browser. Use the source link above to open the canonical record.");
    sec.append(msg);
   }
 }else if(a.body){const body=el("div","article-body");body.textContent=a.body;sec.append(body)}
 else sec.append(el("div","empty","This entry is indexed and ready for its source material."));
 if(a.note)sec.append(el("p","sub",a.note));
 const lower=el("div","article-bottom");
 const toc=el("section","box");toc.append(el("h2","","Article contents"));
 const headings=[...sec.querySelectorAll(".article-body h2,.article-body h3")];
 if(headings.length){const ol=el("ol","");headings.forEach((h,i)=>{const id="heading-"+i;h.id=id;const li=el("li","");li.append(link(h.textContent,"#"+id));ol.append(li)});toc.append(ol)}
 else toc.append(el("p","","Source-led article; use the headings in the original record."));
 const meta=el("section","box");meta.append(el("h2","","Record details"));
 meta.append(el("p","", "Provenance: "+(a.provenance||"Not recorded")));
 meta.append(el("p","", "Source path: "+(a.source_path||"Not recorded")));
 lower.append(toc,meta);sec.append(lower);
 const cats=el("p","");cats.append(document.createTextNode("Categories: "));catsFor(a).forEach(c=>cats.append(link(c.title,"#/category/"+c.id,"tag")));sec.append(cats);
 if(a.related?.length){
  const related=el("section","panel");
  related.append(el("h2","","Related articles"));
  const cards=el("div","cards");
  a.related.map(findArticle).filter(Boolean).forEach(target=>cards.append(articleCard(target)));
  related.append(cards);sec.append(related);
 }
 view.replaceChildren(sec);history.replaceState({route:"article",id},"","#/article/"+id);
}
function renderSearch(q){
 setCrumb([{text:"TO WORLD Wiki",href:"#/"},{text:"Search"}]);view.replaceChildren();
 const sec=el("section","article");sec.append(el("h1","","Search results"),el("p","sub",'Results matching "'+q+'".'));
 const needle=q.toLocaleLowerCase();
 const matches=db.articles.filter(a=>(a.search_text||[a.title,a.summary,(a.tags||[]).join(" ")].join(" ")).toLocaleLowerCase().includes(needle));
 if(!matches.length)sec.append(el("div","empty","No matching pages found. Try another term or add a one-file article record."));
 else{const cards=el("div","cards");matches.forEach(a=>cards.append(articleCard(a)));sec.append(cards)}
 view.append(sec);history.replaceState({route:"search",q},"","#/search/"+encodeURIComponent(q));
}
function articleCard(a){const card=el("a","card","");card.href="#/article/"+a.id;card.append(el("strong","",a.title),el("p","",a.summary),statusTag(a.status));return card}
function route(){
 const path=decodeURIComponent(location.hash.replace(/^#\/?/,""));
 if(!path)return renderHome();
 if(path==="all")return allPages();
 if(path==="categories")return categories();
 if(path==="gallery")return gallery();
 if(path==="recent")return recent();
 if(path==="source-status")return sourceStatus();
 if(path.startsWith("article/"))return articlePage(path.slice(8));
 if(path.startsWith("category/"))return categoryPage(path.slice(9));
 if(path.startsWith("search/"))return renderSearch(path.slice(7));
 return renderHome();
}
function suggestions(){
 const q=search.value.trim().toLocaleLowerCase();suggest.replaceChildren();
 if(!q){suggest.hidden=true;return}
 const found=db.articles.filter(a=>(a.search_text||[a.title,a.summary,(a.tags||[]).join(" ")].join(" ")).toLocaleLowerCase().includes(q)).slice(0,8);
 if(!found.length){suggest.append(el("div","empty","No matching entry yet."))}
 else found.forEach(a=>{const item=link(a.title,"#/article/"+a.id);item.append(el("small","",a.summary));item.addEventListener("click",()=>{suggest.hidden=true;search.value=""});suggest.append(item)});
 suggest.hidden=false;
}
function renderNav(){
 const nav=$("category-nav");nav.replaceChildren();
 db.categories.forEach(c=>nav.append(link(c.title,"#/category/"+c.id)));
}
function renderHome(){
 active=null;setCrumb([{text:"TO WORLD Wiki"}]);view.replaceChildren();
 const home=el("section","home");
 const hero=el("div","hero-cover");
 const img=el("img","");img.src="assets/world-book-cover.webp";img.alt="Wizard on couch surrounded by seven gems in the World Book cover artwork";
 img.onerror=()=>{img.remove();hero.append(el("div","hero-fallback","The owner-supplied seven-gem cover is ready to connect. The local review bundle includes the original website image file."))};
 hero.append(img);home.append(hero);
 home.append(el("div","status-row","THE SHARED WORLD · SOURCE-LINKED WIKI"));
 home.append(el("h1","","Welcome to TO WORLD Wiki"));
 home.append(el("p","sub","A searchable encyclopedia for the shared world, its games, systems, stories and productions. Browse by topic or search across source records."));
 const featured=el("div","cards");db.articles.filter(a=>a.featured).forEach(a=>featured.append(articleCard(a)));
 home.append(el("h2","","Featured articles"),featured,el("h2","","Browse categories"));
 const grid=el("div","category-grid");db.categories.forEach(c=>grid.append(categoryCard(c)));home.append(grid);
 view.append(home);history.replaceState({route:"home"},"","#/");
}
function init(){
 fetch("data/index.json").then(r=>{if(!r.ok)throw Error("index.json not built");return r.json()}).then(data=>{
  db=data;renderNav();route();search.addEventListener("input",suggestions);
  $("search-form").addEventListener("submit",e=>{e.preventDefault();const q=search.value.trim();suggest.hidden=true;if(q)renderSearch(q)});
  document.addEventListener("click",e=>{if(!e.target.closest(".searchbar"))suggest.hidden=true});
  document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();search.focus()}if(e.key==="Escape"){suggest.hidden=true;search.blur()}});
  window.addEventListener("hashchange",route);
 }).catch(e=>{view.replaceChildren(el("div","empty","The wiki index has not been built yet. Run python world-book/build_index.py from the repository root. The source records are ready."));console.error(e)});
}
init();
})();