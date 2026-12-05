(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const manifestUrl = new URL("manifest.json", location.href);
  const content = $("article-view");
  const crumb = $("breadcrumbs");
  const searchForm = $("search-form");
  const searchInput = $("wiki-search");
  const searchResults = $("search-results");
  const sidebarCategories = $("sidebar-categories");
  let manifest = null;
  let articles = [];
  let articleText = new Map();
  let activeView = "home";

  const slug = (text) => String(text).toLowerCase()
    .normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

  function safeText(tag, cls, value) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    node.textContent = value ?? "";
    return node;
  }

  function externalLink(label, url) {
    const a = document.createElement("a");
    a.textContent = label;
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
    })[ch]);
  }

  function resolveMarkdownHref(href, page) {
    if (/^(https?:|mailto:|#|\/)/i.test(href)) return href;
    return new URL(href, new URL(page.source_path, manifestUrl)).href;
  }

  function inlineMarkdown(value, page) {
    let out = escapeHtml(value);
    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, href) =>
      '<a href="' + escapeHtml(resolveMarkdownHref(href,page)) + '">' + escapeHtml(alt || "Image source") + '</a>');
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, href) =>
      '<a href="' + escapeHtml(resolveMarkdownHref(href,page)) + '"' +
      (/^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + label + '</a>');
    out = out.replace(/`([^`]+)`/g,"<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
    out = out.replace(/__([^_]+)__/g,"<strong>$1</strong>");
    out = out.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g,"<em>$1</em>");
    return out;
  }

  function renderMarkdown(markdown, page) {
    const lines = String(markdown).replace(/\r\n/g,"\n").split("\n");
    const blocks = [];
    let paragraph = [];
    let list = null;
    let code = null;
    let tableRows = [];
    let headingCount = 0;

    const flushParagraph = () => {
      if (!paragraph.length) return;
      blocks.push("<p>" + inlineMarkdown(paragraph.join(" ").trim(),page) + "</p>");
      paragraph = [];
    };
    const flushList = () => {
      if (!list) return;
      blocks.push("<" + list.type + ">" + list.items.map(item=>"<li>"+inlineMarkdown(item,page)+"</li>").join("") + "</" + list.type + ">");
      list = null;
    };
    const flushTable = () => {
      if (!tableRows.length) return;
      const rows = tableRows.filter(row => !/^\s*\|?\s*:?-{3,}/.test(row));
      if (rows.length) {
        const parseRow = row => row.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(cell=>cell.trim());
        const cells = rows.map(parseRow);
        const head = cells[0] || [];
        let html = "<table><thead><tr>" + head.map(cell=>"<th>"+inlineMarkdown(cell,page)+"</th>").join("") + "</tr></thead><tbody>";
        cells.slice(1).forEach(row=>{
          html += "<tr>" + head.map((_cell,i)=>"<td>"+inlineMarkdown(row[i]||"",page)+"</td>").join("") + "</tr>";
        });
        html += "</tbody></table>";
        blocks.push(html);
      }
      tableRows = [];
    };
    const flushAll = () => { flushParagraph(); flushList(); flushTable(); };

    for (const raw of lines) {
      const line = raw.trimEnd();
      if (line.startsWith("```")) {
        flushAll();
        if (code === null) code = [];
        else {
          blocks.push("<pre><code>"+escapeHtml(code.join("\n"))+"</code></pre>");
          code = null;
        }
        continue;
      }
      if (code !== null) { code.push(raw); continue; }
      if (!line.trim()) { flushAll(); continue; }

      if (/^\|.*\|$/.test(line)) {
        flushParagraph(); flushList(); tableRows.push(line); continue;
      } else flushTable();

      const heading = line.match(/^(#{1,6})\s+(.+)$/);
      if (heading) {
        flushAll();
        const level = Math.min(heading[1].length,4);
        const title = heading[2].replace(/\s+#+$/,"");
        if (level === 1 && blocks.length === 0) continue;
        const id = "section-" + (++headingCount) + "-" + slug(title);
        blocks.push("<h"+level+" id=\""+id+"\">"+inlineMarkdown(title,page)+"</h"+level+">");
        continue;
      }
      if (/^---+$/.test(line)) { flushAll(); blocks.push("<hr>"); continue; }
      if (line.startsWith(">")) { flushAll(); blocks.push("<blockquote><p>"+inlineMarkdown(line.replace(/^>\s?/,""),page)+"</p></blockquote>"); continue; }

      const ul = line.match(/^\s*[-*+]\s+(.+)$/);
      const ol = line.match(/^\s*\d+[.)]\s+(.+)$/);
      if (ul || ol) {
        flushParagraph();
        const type = ul ? "ul" : "ol";
        if (list && list.type !== type) flushList();
        if (!list) list = {type,items:[]};
        list.items.push((ul||ol)[1]);
        continue;
      }
      flushList();
      paragraph.push(line.trim());
    }
    if (code !== null) blocks.push("<pre><code>"+escapeHtml(code.join("\n"))+"</code></pre>");
    flushAll();
    return blocks.join("\n");
  }

  function getPage(id) {
    return manifest.pages.find(page=>page.id===id);
  }
  function getCategory(id) {
    return manifest.categories.find(category=>category.id===id);
  }
  function categoryNames(page) {
    return (page.categories||[]).map(id=>getCategory(id)).filter(Boolean);
  }

  function setBreadcrumb(parts) {
    crumb.replaceChildren();
    parts.forEach((part,index)=>{
      if(index) crumb.append(" › ");
      if(part.href) {
        const a=document.createElement("a");
        a.href=part.href; a.textContent=part.label;
        crumb.append(a);
      } else crumb.append(document.createTextNode(part.label));
    });
  }

  function setRightPanel(title, body, linkText, linkHref) {
    const box=document.createElement("section");
    box.className="info-card";
    box.append(safeText("h2","",title),safeText("p","",body));
    if(linkText&&linkHref) box.append(externalLink(linkText,linkHref));
    $("right-sidebar").replaceChildren(box);
  }

  function buildSidebar() {
    sidebarCategories.replaceChildren();
    manifest.categories.forEach(category=>{
      const a=safeText("a","",category.title);
      a.href="#category/"+category.id;
      sidebarCategories.append(a);
    });
  }

  function homePanel(category) {
    const panel=document.createElement("section");
    panel.className="home-panel";
    const h=safeText("h2","",category.title);
    const p=safeText("p","",category.description);
    const list=document.createElement("ul");
    category.pages.map(getPage).filter(Boolean).forEach(page=>{
      const li=document.createElement("li");
      const a=safeText("a","",page.title);
      a.href="#article/"+page.id;
      li.append(a);
      list.append(li);
    });
    panel.append(h,p,list);
    return panel;
  }

  function renderHome(updateHash=false) {
    activeView="home";
    if(updateHash && location.hash!=="#main-page") history.pushState({view:"home"},"","#main-page");
    setBreadcrumb([{label:"TO WORLD Wiki"}]);
    content.replaceChildren();
    const shell=document.createElement("div");
    shell.className="article wiki-home";
    shell.append(safeText("p","status-line","PUBLIC KNOWLEDGE INDEX"));
    shell.append(safeText("h1","","Welcome to the TO WORLD Wiki"));
    shell.append(safeText("p","home-lead","An encyclopedia for the shared world and its connected games, systems, stories and productions. Search for a subject or browse by category. Every article links to its maintained source record."));
    const topCats=document.createElement("div");
    topCats.className="home-grid";
    manifest.categories.forEach(category=>topCats.append(homePanel(category)));
    shell.append(topCats);

    const section=safeText("section","");
    section.append(safeText("h2","","Featured articles"));
    const featured=document.createElement("div");
    featured.className="featured-list";
    manifest.pages.filter(page=>page.featured).forEach(page=>{
      const a=document.createElement("a");
      a.className="featured-link";
      a.href="#article/"+page.id;
      a.append(safeText("strong","",page.title),safeText("small","",page.summary));
      featured.append(a);
    });
    section.append(featured);
    shell.append(section);
    const foot=safeText("section","");
    foot.append(safeText("h2","","How this wiki is maintained"));
    foot.append(safeText("p","","This is a source-linked index, not a replacement for the original canon records. Public articles display the contents of their maintained repository files. Proposals, historical notes and unresolved records retain their stated status."));
    const links=document.createElement("p");
    const all=safeText("a","","Browse all pages");
    all.href="#all-pages";
    links.append(all," · ");
    const cat=safeText("a","","Browse categories");
    cat.href="#categories";
    links.append(cat);
    foot.append(links);
    shell.append(foot);
    content.append(shell);
    setRightPanel("For readers","Start with the featured articles, or browse the categories to find a subject.","Open all pages",baseHref("all-pages"));
  }

  function baseHref(route) { return "#"+route; }

  function renderAllPages(updateHash=false) {
    activeView="all";
    if(updateHash) history.pushState({view:"all"},"","#all-pages");
    setBreadcrumb([{label:"TO WORLD Wiki",href:"#main-page"},{label:"All pages"}]);
    content.replaceChildren();
    const shell=safeText("section","article");
    shell.append(safeText("h1","","All pages"));
    shell.append(safeText("p","article-subtitle",manifest.pages.length+" indexed articles and data references."));
    const list=document.createElement("ul");
    list.className="index-list";
    [...manifest.pages].sort((a,b)=>a.title.localeCompare(b.title)).forEach(page=>{
      const li=document.createElement("li");
      const a=safeText("a","","");
      a.textContent=page.title;
      a.href="#article/"+page.id;
      li.append(a);
      list.append(li);
    });
    shell.append(list);
    content.append(shell);
    setRightPanel("Article index","This list contains public entries only. Private working records are not automatically included.","Open machine index",new URL("manifest.json",location.href).href);
  }

  function renderCategories(updateHash=false) {
    activeView="categories";
    if(updateHash) history.pushState({view:"categories"},"","#categories");
    setBreadcrumb([{label:"TO WORLD Wiki",href:"#main-page"},{label:"Categories"}]);
    content.replaceChildren();
    const shell=safeText("section","article");
    shell.append(safeText("h1","","Categories"));
    shell.append(safeText("p","article-subtitle","Browse articles by subject. A page can belong to more than one category."));
    const grid=document.createElement("div");
    grid.className="category-list";
    manifest.categories.forEach(category=>{
      const card=document.createElement("section");
      card.className="category-card";
      card.append(safeText("h2","",category.title),safeText("p","",category.description));
      category.pages.map(getPage).filter(Boolean).forEach(page=>{
        const a=safeText("a","",page.title); a.href="#article/"+page.id; card.append(a);
      });
      grid.append(card);
    });
    shell.append(grid);
    content.append(shell);
    setRightPanel("Categories","Browse the subject areas in the public World Book.");
  }

  function statusClass(status) {
    if(status==="OWNER-STATED"||status==="OWNER-APPROVED") return "owner";
    if(status==="PROPOSAL"||status==="ASSISTANT-PROPOSED") return "proposal";
    return "";
  }

  function buildToc(root) {
    const headings=[...(root || content).querySelectorAll(".article-body h2,.article-body h3,.article-body h4")];
    if(!headings.length) return null;
    const box=document.createElement("section");
    box.className="contents-box";
    box.append(safeText("h2","","Contents"));
    const list=document.createElement("ol");
    headings.forEach(heading=>{
      const li=document.createElement("li");
      if(heading.tagName==="H3") li.style.marginLeft="12px";
      if(heading.tagName==="H4") li.style.marginLeft="24px";
      const a=safeText("a","",heading.textContent);
      a.href="#"+heading.id;
      a.addEventListener("click",()=>{
        const target=document.getElementById(heading.id);
        if(target) target.scrollIntoView({block:"start"});
      });
      li.append(a); list.append(li);
    });
    box.append(list);
    return box;
  }

  async function renderArticle(id, updateHash=true) {
    const page=getPage(id);
    if(!page) { renderHome(); return; }
    activeView="article";
    if(updateHash && location.hash!=="#article/"+id) history.pushState({view:"article",id},"","#article/"+id);
    setBreadcrumb([{label:"TO WORLD Wiki",href:"#main-page"},...categoryNames(page).map(c=>({label:c.title,href:"#category/"+c.id})),{label:page.title}]);
    content.replaceChildren(safeText("div","loading-state","Loading article source…"));
    const source=articleText.get(id);
    if(source===undefined) {
      content.replaceChildren(safeText("div","empty-state","The source file could not be loaded. Open the source record directly from the repository."));
      return;
    }
    content.replaceChildren();
    const article=document.createElement("div");
    article.className="article";
    const titlebar=document.createElement("div");
    titlebar.className="article-titlebar";
    titlebar.append(safeText("h1","",page.title));
    const label=safeText("span","status-tag "+statusClass(page.status),page.status);
    titlebar.append(label);
    article.append(titlebar,safeText("p","article-subtitle",page.summary));

    const tools=document.createElement("div");
    tools.className="article-tools";
    const view=externalLink("View source ↗",page.source_url);
    const edit=document.createElement("a");
    edit.href=page.source_url.replace("/blob/","/edit/");
    edit.target="_blank"; edit.rel="noopener noreferrer"; edit.textContent="Suggest an edit ↗";
    const history=externalLink("Page history ↗",page.history_url);
    tools.append(view,edit,history);
    article.append(tools);

    const body=document.createElement("div");
    body.className="article-body";
    if(page.kind==="data-reference") {
      const pre=document.createElement("pre");
      const code=document.createElement("code");
      try { code.textContent=JSON.stringify(JSON.parse(source),null,2); }
      catch { code.textContent=source; }
      pre.append(code); body.append(pre);
    } else {
      body.innerHTML=renderMarkdown(source,page);
    }
    article.append(body);

    content.replaceChildren(article);
    const lower=document.createElement("div");
    lower.className="article-lower";
    const toc=buildToc(article);
    if(toc) lower.append(toc);
    else lower.append(safeText("div","contents-box","This article has no section headings."));
    const meta=document.createElement("section");
    meta.className="metadata-box";
    meta.append(safeText("h2","","Article details"));
    const dl=document.createElement("dl");
    const fields=[
      ["Article ID",page.id],
      ["Content type",page.kind],
      ["Source file",page.source_path],
      ["Source status",page.status]
    ];
    fields.forEach(([term,value])=>{
      dl.append(safeText("dt","",term),safeText("dd","",value));
    });
    meta.append(dl); lower.append(meta); article.append(lower);

    const cats=document.createElement("div");
    cats.className="category-links";
    cats.append(document.createTextNode("Categories: "));
    categoryNames(page).forEach(category=>{
      const a=safeText("a","category-chip",category.title);
      a.href="#category/"+category.id; cats.append(a);
    });
    article.append(cats);
    content.replaceChildren(article);

    setRightPanel("About this article","The article is rendered from the maintained source file. Use source and history links to inspect the canonical record.","Open source",page.source_url);
  }

  function renderCategory(id, updateHash=true) {
    const category=getCategory(id);
    if(!category) { renderCategories(); return; }
    activeView="category";
    if(updateHash) history.pushState({view:"category",id},"","#category/"+id);
    setBreadcrumb([{label:"TO WORLD Wiki",href:"#main-page"},{label:"Categories",href:"#categories"},{label:category.title}]);
    content.replaceChildren();
    const shell=document.createElement("section");
    shell.className="article";
    shell.append(safeText("h1","",category.title),safeText("p","article-subtitle",category.description));
    const list=document.createElement("div");
    list.className="featured-list";
    category.pages.map(getPage).filter(Boolean).forEach(page=>{
      const a=document.createElement("a");
      a.className="featured-link"; a.href="#article/"+page.id;
      a.append(safeText("strong","",page.title),safeText("small","",page.summary));
      list.append(a);
    });
    shell.append(list); content.append(shell);
    setRightPanel("Category index",category.title+" contains "+category.pages.length+" public article(s).","Browse all pages","#all-pages");
  }

  function showSearchResults(term, updateHash=true) {
    const query=term.trim().toLocaleLowerCase();
    if(updateHash) history.pushState({view:"search",query:term},"","#search/"+encodeURIComponent(term));
    activeView="search";
    setBreadcrumb([{label:"TO WORLD Wiki",href:"#main-page"},{label:"Search results"}]);
    content.replaceChildren();
    const shell=document.createElement("section");
    shell.className="article";
    shell.append(safeText("h1","","Search results"),safeText("p","article-subtitle",'Results for “'+term+'”.'));
    const matches=manifest.pages.filter(page=>{
      const full=[page.title,page.summary,...page.keywords, ...(page.categories||[]).map(id=>getCategory(id)?.title||""),articleText.get(page.id)||""].join(" ").toLocaleLowerCase();
      return full.includes(query);
    });
    if(!matches.length) shell.append(safeText("div","empty-state","No matching pages found. Try a different term or browse the categories."));
    else {
      const list=document.createElement("div"); list.className="featured-list";
      matches.forEach(page=>{
        const a=document.createElement("a"); a.className="featured-link"; a.href="#article/"+page.id;
        a.append(safeText("strong","",page.title),safeText("small","",page.summary));
        list.append(a);
      });
      shell.append(list);
    }
    content.append(shell);
    setRightPanel("Search index",matches.length+" article(s) match this search.","Open all pages","#all-pages");
  }

  function updateSearchDropdown() {
    const term=searchInput.value.trim().toLocaleLowerCase();
    searchResults.replaceChildren();
    if(!term) { searchResults.hidden=true; return; }
    const matches=manifest.pages.filter(page=>{
      const full=[page.title,page.summary,...page.keywords,articleText.get(page.id)||""].join(" ").toLocaleLowerCase();
      return full.includes(term);
    }).slice(0,10);
    if(!matches.length) {
      searchResults.append(safeText("div","search-empty","No article matches yet."));
    } else {
      matches.forEach(page=>{
        const a=document.createElement("a"); a.href="#article/"+page.id;
        a.append(safeText("strong","",page.title),safeText("small","",page.summary));
        a.addEventListener("click",()=>{searchResults.hidden=true;searchInput.value="";});
        searchResults.append(a);
      });
    }
    searchResults.hidden=false;
  }

  function routeFromHash() {
    const route=decodeURIComponent(location.hash.slice(1));
    if(!route||route==="main-page") return renderHome(false);
    if(route==="all-pages") return renderAllPages(false);
    if(route==="categories") return renderCategories(false);
    if(route==="source-status") return renderStatusGuide(false);
    if(route.startsWith("article/")) return renderArticle(route.slice(8),false);
    if(route.startsWith("category/")) return renderCategory(route.slice(9),false);
    if(route.startsWith("search/")) return showSearchResults(route.slice(7),false);
    return renderHome(false);
  }

  function renderStatusGuide(updateHash=true) {
    activeView="status";
    if(updateHash) history.pushState({view:"status"},"","#source-status");
    setBreadcrumb([{label:"TO WORLD Wiki",href:"#main-page"},{label:"Source status guide"}]);
    content.replaceChildren();
    const shell=document.createElement("section"); shell.className="article";
    shell.append(safeText("h1","","Source status guide"));
    const items=[
      ["OWNER-STATED","A direct owner statement recorded in an accessible source."],
      ["OWNER-SUPPLIED","Material supplied by the owner. Supply does not itself mean public approval."],
      ["OWNER-APPROVED","The owner explicitly approved the material for the stated scope."],
      ["ASSISTANT-PROPOSED","A suggestion generated by an assistant. It is not owner canon."],
      ["INFERENCE","An interpretation or conclusion that is not directly stated by the source."],
      ["UNVERIFIED","The source, status or claim has not been independently checked."],
      ["SUPERSEDED","Preserved historical material that no longer governs where a later source controls."]
    ];
    items.forEach(([label,meaning])=>{
      const panel=document.createElement("section"); panel.className="home-panel";
      panel.append(safeText("h2","",label),safeText("p","",meaning));
      shell.append(panel);
    });
    shell.append(safeText("p","article-subtitle","These labels describe provenance and authority. They are not decorative ratings and should never be inferred from repetition, silence or lack of objection."));
    content.append(shell);
    setRightPanel("Source integrity","Open source records before promoting a statement to canon or public release.","Return to main page","#main-page");
  }

  searchInput.addEventListener("input",updateSearchDropdown);
  searchForm.addEventListener("submit",event=>{
    event.preventDefault();
    const term=searchInput.value.trim();
    if(term) { searchResults.hidden=true; showSearchResults(term,true); }
  });
  document.addEventListener("click",event=>{
    if(!event.target.closest(".search-band")) searchResults.hidden=true;
    const nav=event.target.closest("[data-view]");
    if(nav) {
      const view=nav.dataset.view;
      if(view==="home") renderHome(true);
      else if(view==="all") renderAllPages(true);
      else if(view==="categories") renderCategories(true);
    }
  });
  window.addEventListener("hashchange",routeFromHash);
  window.addEventListener("popstate",routeFromHash);
  document.addEventListener("keydown",event=>{
    if(event.key==="/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault(); searchInput.focus();
    }
    if(event.key==="Escape") { searchResults.hidden=true; searchInput.blur(); }
  });

  async function init() {
    try {
      const response=await fetch(manifestUrl,{cache:"no-cache"});
      if(!response.ok) throw new Error("Index request failed: "+response.status);
      manifest=await response.json();
      articles=manifest.pages||[];
      buildSidebar();
      await Promise.all(articles.map(async page=>{
        try {
          const url=new URL(page.source_path,manifestUrl);
          const res=await fetch(url,{cache:"no-cache"});
          if(!res.ok) throw new Error("Source request failed: "+res.status);
          articleText.set(page.id,await res.text());
        } catch(error) {
          articleText.set(page.id,"");
          console.warn("Could not load article source",page.id,error);
        }
      }));
      routeFromHash();
    } catch(error) {
      content.replaceChildren(safeText("div","empty-state","The wiki index could not be loaded. Check the manifest path and published site base URL."));
      console.error(error);
    }
  }
  init();
})();