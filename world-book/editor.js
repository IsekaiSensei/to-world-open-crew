(() => {
  "use strict";
  const STORAGE_KEY = "to-world-worldbook-drafts-v1";
  const form = document.getElementById("draft-form");
  const idField = document.getElementById("draft-id");
  const typeField = document.getElementById("draft-type");
  const titleField = document.getElementById("draft-title");
  const statusField = document.getElementById("draft-status");
  const sourceField = document.getElementById("draft-source");
  const excerptField = document.getElementById("draft-excerpt");
  const contentField = document.getElementById("draft-content");
  const linksField = document.getElementById("draft-links");
  const formTitle = document.getElementById("form-title");
  const formStatus = document.getElementById("form-status");
  const list = document.getElementById("draft-list");
  const count = document.getElementById("draft-count");
  const deleteButton = document.getElementById("delete-draft");
  let drafts = [];
  let storageAvailable = true;

  function safeLoad() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(parsed)) throw new Error("Saved draft data is not a list.");
      drafts = parsed.filter(item => item && typeof item === "object" && typeof item.id === "string");
    } catch (error) {
      storageAvailable = false;
      drafts = [];
      formStatus.textContent = "Browser storage is unavailable or contains invalid data. Export/import is still available for JSON files.";
    }
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
      storageAvailable = true;
      return true;
    } catch (error) {
      storageAvailable = false;
      formStatus.textContent = "Could not save in this browser. Export the JSON backup to keep your work.";
      return false;
    }
  }

  function slug(text) {
    return text.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48) || "untitled";
  }

  function newId(title) {
    return slug(title) + "-" + Date.now().toString(36);
  }

  function node(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function clearForm() {
    form.reset();
    idField.value = "";
    typeField.value = "Page";
    statusField.value = "ASSISTANT-PROPOSED";
    formTitle.textContent = "New Page";
    deleteButton.disabled = true;
    formStatus.textContent = storageAvailable ? "New local draft." : "Storage is unavailable; export after drafting.";
  }

  function fillForm(draft) {
    idField.value = draft.id;
    typeField.value = draft.type || "Page";
    titleField.value = draft.title || "";
    statusField.value = draft.status || "ASSISTANT-PROPOSED";
    sourceField.value = draft.sourceUrl || "";
    excerptField.value = draft.excerpt || "";
    contentField.value = draft.content || "";
    linksField.value = (draft.connections || []).join("\n");
    formTitle.textContent = "Edit " + (draft.type || "Page");
    deleteButton.disabled = false;
    formStatus.textContent = "Editing " + draft.id;
    document.getElementById("draft-title").focus();
  }

  function renderList() {
    list.replaceChildren();
    count.textContent = drafts.length + (drafts.length === 1 ? " draft" : " drafts");
    if (!drafts.length) {
      list.append(node("div","empty-state","No local drafts yet. Start with a Page, then connect it to a Scroll or Book."));
      return;
    }
    drafts.slice().sort((a,b)=>(b.updatedAt||"").localeCompare(a.updatedAt||"")).forEach(draft=>{
      const card=node("section","draft-card");
      card.setAttribute("aria-current",draft.id===idField.value?"true":"false");
      const open=node("button","",draft.title || "Untitled");
      open.type="button";
      open.addEventListener("click",()=>fillForm(draft));
      const meta=node("div","draft-meta",(draft.type||"Page")+" · "+(draft.status||"UNVERIFIED")+" · "+draft.id);
      const actions=node("div","draft-actions");
      const edit=node("button","","Edit"); edit.type="button"; edit.addEventListener("click",()=>fillForm(draft));
      const remove=node("button","","Delete"); remove.type="button"; remove.addEventListener("click",()=>removeDraft(draft.id));
      actions.append(edit,remove);
      card.append(open,meta,actions);
      list.append(card);
    });
  }

  function removeDraft(id) {
    const index=drafts.findIndex(item=>item.id===id);
    if (index<0) return;
    drafts.splice(index,1);
    persist();
    if (idField.value===id) clearForm();
    renderList();
    formStatus.textContent="Draft deleted from this browser.";
  }

  form.addEventListener("submit", event=>{
    event.preventDefault();
    const title=titleField.value.trim();
    const content=contentField.value.trim();
    if (!title || !content) {
      formStatus.textContent="Add a title and content before saving.";
      return;
    }
    const prior=drafts.find(item=>item.id===idField.value);
    const id=prior ? prior.id : newId(title);
    const record={
      id,
      type:typeField.value,
      title,
      status:statusField.value,
      sourceUrl:sourceField.value.trim(),
      excerpt:excerptField.value.trim(),
      content,
      connections:linksField.value.split("\n").map(value=>value.trim()).filter(Boolean),
      createdAt:prior?.createdAt || new Date().toISOString(),
      updatedAt:new Date().toISOString()
    };
    const index=drafts.findIndex(item=>item.id===id);
    if (index>=0) drafts[index]=record; else drafts.push(record);
    const saved=persist();
    idField.value=id;
    formTitle.textContent="Edit "+record.type;
    deleteButton.disabled=false;
    renderList();
    formStatus.textContent=saved ? "Saved locally. This is still a draft, not published canon." : "Draft is in memory but could not be saved. Export JSON backup now.";
  });

  document.getElementById("new-draft").addEventListener("click",clearForm);
  deleteButton.addEventListener("click",()=>{ if (idField.value) removeDraft(idField.value); });

  document.getElementById("export-json").addEventListener("click",()=>{
    const payload={
      format:"to-world-worldbook-local-drafts",
      version:1,
      exportedAt:new Date().toISOString(),
      warning:"Local drafts only. Export does not publish or approve canon.",
      drafts
    };
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url; a.download="to-world-worldbook-drafts.json";
    document.body.append(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    formStatus.textContent="JSON backup exported.";
  });

  document.getElementById("import-json").addEventListener("change",async event=>{
    const file=event.target.files?.[0];
    if (!file) return;
    try {
      const payload=JSON.parse(await file.text());
      const incoming=Array.isArray(payload) ? payload : payload.drafts;
      if (!Array.isArray(incoming)) throw new Error("This file does not contain a draft list.");
      const valid=incoming.filter(item=>item && typeof item.title==="string" && typeof item.content==="string");
      const byId=new Map(drafts.map(item=>[item.id,item]));
      valid.forEach((item,i)=>{
        const id=typeof item.id==="string" && item.id ? item.id : newId(item.title+"-"+i);
        byId.set(id,{...item,id});
      });
      drafts=[...byId.values()];
      persist();
      renderList();
      formStatus.textContent="Imported "+valid.length+" draft(s). Review their provenance before using them.";
    } catch (error) {
      formStatus.textContent="Import failed: "+error.message;
    } finally {
      event.target.value="";
    }
  });

  document.getElementById("draft-source").addEventListener("input",()=>{
    sourceField.setCustomValidity("");
    if(sourceField.value && !/^https:\/\//i.test(sourceField.value)) {
      sourceField.setCustomValidity("Use an HTTPS source URL, or leave this blank and describe the private source in the provenance note.");
    }
  });

  safeLoad();
  renderList();
  clearForm();
})();