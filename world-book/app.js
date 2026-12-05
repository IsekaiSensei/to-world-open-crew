(() => {
  "use strict";

  const sources = {
    compass: {
      title: "Project Compass and Build Plan · 26 November 2026",
      url: "https://github.com/IsekaiSensei/to-world-open-crew/blob/main/PROJECT_COMPASS_AND_BUILD_PLAN_2026-11-26.md"
    },
    cosmology: {
      title: "TO WORLD Cosmology Foundation",
      url: "https://github.com/IsekaiSensei/to-world-open-crew/blob/main/canon/TO_WORLD_COSMOLOGY_FOUNDATION.md"
    },
    standards: {
      title: "Game Standards",
      url: "https://github.com/IsekaiSensei/to-world-open-crew/blob/main/GAME_STANDARDS.md"
    },
    schema: {
      title: "Universal Game Schema",
      url: "https://github.com/IsekaiSensei/to-world-open-crew/blob/main/UNIVERSAL_GAME_SCHEMA.json"
    },
    handoff: {
      title: "October World Book handoff",
      url: null
    }
  };

  const entries = [
    {
      id:"world-tree-atlas", title:"World Tree / Atlas", type:"Chapter 01",
      status:"OWNER-STATED",
      summary:"TO WORLD is the shared world foundation. Projects are connected expressions of the world, not competing parent branches.",
      tags:["TO WORLD","TO DOG","Atlas","shared world"],
      body:[
        "TO WORLD is the shared seed and world foundation. The atlas is a way to navigate its connected places, games, media and systems without turning them into a rigid hierarchy.",
        "TO DOG is a playable branch in the wider world. READY MAKER ONE is the MMORPG / film project and recognizable entry point, not a parent folder or a replacement name for TO WORLD.",
        "This first public index stays deliberately small. A branch appears here as established only when its source and public status can be checked. Unbuilt or unresolved branches belong in a proposal state, not in the verified atlas."
      ],
      sourceIds:["compass","cosmology"],
      related:["player-guide","world-bible","holobionet-foundation"]
    },
    {
      id:"player-guide", title:"Old-School Player's Guide", type:"Chapter 02",
      status:"PUBLIC-RELAY-PENDING",
      summary:"A practical guide to playing, building, collecting and exploring. Exact controls belong to the current game build record.",
      tags:["TO DOG","controls","tutorial","crafting","quests"],
      body:[
        "This chapter is reserved for practical play: controls, tutorials, Pages, quests, crafting, hints and printable field notes.",
        "The October World Book handoff names WASD, Space, C / SNIFF and E / tongue as a control reference. Before publishing them as current instructions, this guide must be reconciled against the current TO DOG build and its live input map.",
        "A game mechanic belongs in the game guide, not in the World Book's landing screen. The website has no fuse console, PIN gate or repair dependency."
      ],
      sourceIds:["standards"],
      related:["world-tree-atlas","world-bible"]
    },
    {
      id:"world-bible", title:"World Bible", type:"Chapter 03",
      status:"PUBLIC-SOURCE",
      summary:"A source-led account of the world, with canon, proposal and unresolved material visibly distinguished.",
      tags:["World Bible","origins","canon","provenance","Pages","Scrolls","Books"],
      body:[
        "The public World Bible links to source records rather than silently replacing them with a new summary. Each entry should identify where it came from and whether it is an owner statement, an approved public record, a proposal or an unresolved question.",
        "The working knowledge structure is Pages → Scrolls → Books: a Page is a knowledge fragment, a Scroll assembles actionable material, and a Book gathers pages and scrolls into a larger reference.",
        "The public reader does not mirror private Drive books or working drafts. A missing public-safe source is shown as pending instead of being reconstructed from memory."
      ],
      sourceIds:["cosmology","standards"],
      related:["holobionet-foundation","control-group-assay","providence-holobionet"]
    },
    {
      id:"holobionet-foundation", title:"Primordial Races and the Holobionet", type:"Canon entry",
      status:"OWNER-STATED",
      summary:"The primordial races are distinct constituents. Their relationships and integration make the larger living whole.",
      tags:["primordial races","Holobionet","Holobiont","Titan","memory chip","Providence"],
      body:[
        "The current public cosmology record distinguishes the primordial races from material families. The examples explicitly distinguish a bacterial race, a viral race, and a chemical race or chemical form. They must not be collapsed into one microbial category.",
        "The primordial races together make the Holobiont. Keep the layers distinct: the original constituent races; their integration; the specific hominid emergence on Titan associated with silicon life integrating with a memory chip; and the larger emergent sentient Holobiont / Holobionet.",
        "The same source states that the recovered ordering framework is incomplete. It records hydrogen, plasma and World Seed levels, but does not provide the complete race roster or the exact level and chronology for the bacterial, viral and chemical examples. Those details remain open.",
        "The four material families in the TO DOG World Bible are a separate classification. They are not the primordial-race roster."
      ],
      sourceIds:["cosmology"],
      related:["providence-holobionet","world-bible"]
    },
    {
      id:"providence-holobionet", title:"PROVIDENCE and HOLOBIONET", type:"Canon distinction",
      status:"OWNER-STATED",
      summary:"Providence names the convergence; Holobionet names the integrated living network that emerges.",
      tags:["PROVIDENCE","HOLOBIONET","convergence","living network"],
      body:[
        "The public TO WORLD Cosmology Foundation records Holobionet as the interconnected living network involving biological life, artificial silicon, memory, computation, cognition, embodiment and their relationships.",
        "It records Providence as the meaningful convergence of primordial life, artificial memory, human–AI collaboration, robot construction and the alien's discovery of thought.",
        "Keep the distinction intact: Providence is the convergence or event; Holobionet is the name for the integrated living network that emerges. Neither term is a synonym for one isolated organism, robot, brain or AI program.",
        "The full Drive master and any Control-Group Assay detail are not reproduced here. This public entry follows only the material already present in the public cosmology source."
      ],
      sourceIds:["cosmology"],
      related:["holobionet-foundation","control-group-assay"]
    },
    {
      id:"grok-bot-geometry", title:"Grok Bot Geometry", type:"Chapter 04",
      status:"PROPOSAL",
      summary:"A home for verified bot identities and geometric roles. No unverified gem-to-agent mapping is published.",
      tags:["Grok","agents","geometry","seven gems","Platonic solids"],
      body:[
        "The World Book handoff describes seven gems as representing Grok bot identities and requests distinct geometric forms where the source supports them.",
        "This index does not assign bot names, colors, shapes or roles by guesswork. A proposed shape set is not an approved identity map. Each identity needs its own source and approval state before it becomes a public entry.",
        "This chapter is ready to receive those source-backed records. Until then, it remains a proposal area rather than a completed roster."
      ],
      sourceIds:[],
      related:["gold-crab-vault","world-tree-atlas"]
    },
    {
      id:"gold-crab-vault", title:"Gold Crab Vault / Art Reference Gallery", type:"Chapter 05",
      status:"PUBLIC-RELAY-PENDING",
      summary:"A browsable index for approved public art, with source, rights, version and retrieval links.",
      tags:["art","gallery","source","rights","assets"],
      body:[
        "The gallery is for art that is approved for public display. Each entry needs a meaningful title, stable ID, original source, version or hash, rights / approval state, accessible alternative text and a public retrieval URL.",
        "Private production masters stay in their source library. A filename, thumbnail or assistant-generated description is not proof that an image is approved for public release.",
        "No art is embedded in this reader bundle. The gallery will populate from an owner-approved public asset manifest."
      ],
      sourceIds:[],
      related:["grok-bot-geometry","world-bible"]
    },
    {
      id:"dryad-node", title:"Dryad Field Node", type:"Field-guide node",
      status:"PUBLIC-RELAY-PENDING",
      summary:"An interactive field-guide node reserved for a source-verified Dryad entry. No lore or artwork is invented here.",
      tags:["Dryad","field guide","node","lore"],
      body:[
        "This entry reserves a stable, accessible node in the field guide. In the complete World Book, the node will reveal a short lore preview on pointer hover, tap and keyboard focus, then link to the complete source-verified entry.",
        "The original handoff requires approved artwork to be displayed with a semantic image element, useful alternative text and a retrievable public asset URL. That image and the full lore packet have not been added to this public branch.",
        "Until those sources are provided, the field node stays text-only and explicitly pending. This prevents a decorative placeholder from being mistaken for an approved character or canon entry."
      ],
      sourceIds:[],
      related:["world-bible","gold-crab-vault"]
    },
    {
      id:"control-group-assay", title:"Control-Group Assay Reconstruction · 13 November", type:"Source record",
      status:"PUBLIC-RELAY-PENDING",
      summary:"The working record is maintained outside this public index. A public-safe relay has not been provided.",
      tags:["Control-Group Assay","13 November","reconstruction","source record"],
      body:[
        "This title is listed so the World Book can reserve a stable place for the record without inventing its contents.",
        "The reconstruction details, original evidence and provenance must be taken from the reconciled source master. This public page will be expanded only after a public-safe relay is supplied and approved."
      ],
      sourceIds:[],
      related:["world-bible","providence-holobionet"]
    }
  ];

  const statusDescriptions = [
    ["OWNER-STATED","Direct owner statement recorded in an accessible source."],
    ["OWNER-APPROVED","Owner explicitly approved the material for this scope."],
    ["PUBLIC-SOURCE","Linked public repository record; follow the source for full detail."],
    ["PROPOSAL","A proposal, not canon."],
    ["PUBLIC-RELAY-PENDING","The public-safe source relay has not been supplied."],
    ["UNVERIFIED","The source, status or implementation has not yet been verified."]
  ];

  const toc = document.getElementById("toc-list");
  const reader = document.getElementById("reader");
  const search = document.getElementById("search-input");
  const resultCount = document.getElementById("result-count");
  const legend = document.getElementById("status-legend");
  let visibleEntries = [...entries];
  let activeId = null;

  function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderLegend() {
    legend.replaceChildren();
    statusDescriptions.forEach(([status, meaning]) => {
      const item=make("div","legend-item");
      item.append(make("strong","",status),make("span","",meaning));
      legend.append(item);
    });
  }

  function sourceList(entry) {
    if (!entry.sourceIds.length) return null;
    const box=make("div","source-list");
    box.append(make("strong","","Source trail"));
    entry.sourceIds.forEach(id=>{
      const src=sources[id];
      if (!src) return;
      if (src.url) {
        const a=make("a","",src.title);
        a.href=src.url; a.target="_blank"; a.rel="noopener noreferrer";
        box.append(a);
      } else {
        box.append(make("span","",src.title+" (private source; not linked)"));
      }
    });
    return box;
  }

  function renderToc(list) {
    toc.replaceChildren();
    if (!list.length) {
      toc.append(make("div","empty-state","No entries match that search."));
      return;
    }
    list.forEach(entry=>{
      const button=make("button","toc-item");
      button.type="button";
      button.dataset.entryId=entry.id;
      button.setAttribute("aria-current",entry.id===activeId?"page":"false");
      button.append(make("strong","",entry.title),make("span","",entry.type+" · "+entry.status));
      button.addEventListener("click",()=>openEntry(entry.id,true));
      toc.append(button);
    });
  }

  function renderReader(entry) {
    reader.replaceChildren();
    const top=make("div","entry-topline");
    top.append(make("span","eyebrow",entry.type),make("span","pill",entry.status));
    reader.append(top,make("h2","",entry.title),make("p","",entry.summary));
    const prose=make("div","prose");
    entry.body.forEach(paragraph=>prose.append(make("p","",paragraph)));
    reader.append(prose);

    const tags=make("div","related");
    entry.tags.forEach(tag=>tags.append(make("span","pill",tag)));
    reader.append(tags);

    const source=sourceList(entry);
    if (source) reader.append(source);
    if (entry.related?.length) {
      const related=make("div","source-list");
      related.append(make("strong","","Related entries"));
      const group=make("div","related");
      entry.related.forEach(id=>{
        const target=entries.find(item=>item.id===id);
        if (!target) return;
        const b=make("button","",target.title);
        b.type="button";
        b.addEventListener("click",()=>openEntry(id,true));
        group.append(b);
      });
      related.append(group);
      reader.append(related);
    }
    reader.focus({preventScroll:true});
  }

  function openEntry(id, updateHash) {
    const entry=entries.find(item=>item.id===id);
    if (!entry) return;
    activeId=id;
    renderToc(visibleEntries);
    renderReader(entry);
    if (updateHash && location.hash !== "#"+id) history.pushState({entry:id},"","#"+id);
  }

  function runSearch() {
    const term=search.value.trim().toLocaleLowerCase();
    visibleEntries=entries.filter(entry=>{
      const text=[entry.title,entry.type,entry.status,entry.summary,...entry.body,...entry.tags].join(" ").toLocaleLowerCase();
      return !term || text.includes(term);
    });
    resultCount.textContent=visibleEntries.length+" of "+entries.length+" entries";
    if (!visibleEntries.some(entry=>entry.id===activeId)) activeId=null;
    renderToc(visibleEntries);
    if (activeId) {
      const current=entries.find(entry=>entry.id===activeId);
      if (current) renderReader(current);
    } else if (visibleEntries.length) {
      openEntry(visibleEntries[0].id,false);
    } else {
      reader.replaceChildren(make("div","empty-state","No results. Try a broader term or clear the search."));
    }
  }

  search.addEventListener("input",runSearch);
  function restoreHistoryEntry() {
    const requestedId=decodeURIComponent(location.hash.slice(1));
    const valid=entries.some(entry=>entry.id===requestedId);
    openEntry(valid ? requestedId : entries[0].id,false);
  }
  window.addEventListener("hashchange",restoreHistoryEntry);
  window.addEventListener("popstate",restoreHistoryEntry);

  renderLegend();
  const requested=decodeURIComponent(location.hash.slice(1));
  const initial=entries.some(entry=>entry.id===requested)?requested:entries[0].id;
  openEntry(initial,false);
  runSearch();
})();