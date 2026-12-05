#!/usr/bin/env python3
"""Build the TO WORLD Wiki index from one-record-per-file content data."""
from pathlib import Path
import json, re

ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/"world-book"
DATA=BASE/"data"

def read_records(folder):
    out=[]
    for path in sorted(folder.glob("*.json")):
        if path.name.startswith("_"): continue
        item=json.loads(path.read_text(encoding="utf-8"))
        item.setdefault("record_file",path.relative_to(ROOT).as_posix())
        if "id" not in item or "title" not in item:
            raise ValueError(f"{path}: every record needs id and title")
        out.append(item)
    return out

articles=read_records(DATA/"articles")
categories=read_records(DATA/"categories")
gallery=read_records(DATA/"gallery")
ids=[x["id"] for x in articles]
if len(ids)!=len(set(ids)): raise ValueError("Duplicate article IDs")
cat_ids={x["id"] for x in categories}
article_ids=set(ids)
for article in articles:
    missing=set(article.get("categories",[]))-cat_ids
    if missing: raise ValueError(f"{article['id']}: unknown categories {sorted(missing)}")
    missing_related=set(article.get("related",[]))-article_ids
    if missing_related: raise ValueError(f"{article['id']}: unknown related article IDs {sorted(missing_related)}")
    source_text=""
    source_path=article.get("source_path","")
    if source_path:
        source_file=ROOT/source_path
        if source_file.exists() and source_file.is_file():
            source_text=source_file.read_text(encoding="utf-8",errors="replace")
    chapter_text=""
    if article.get("body")=="chapter-index":
        chapter_file=DATA/"world-bible-chapters.json"
        if chapter_file.exists():
            chapter_data=json.loads(chapter_file.read_text(encoding="utf-8"))
            chapter_text=" ".join(ch.get("title","") for ch in chapter_data.get("chapters",[]))
    article["search_text"]=" ".join([
        article.get("title",""),article.get("summary",""),article.get("body",""),
        source_path," ".join(article.get("tags",[])),source_text,chapter_text
    ])
for category in categories:
    category["article_ids"]=[a["id"] for a in articles if category["id"] in a.get("categories",[])]
payload={
  "schema_version":"1.0.0",
  "site_title":"TO WORLD Wiki",
  "generated_at":"BUILD_TIME",
  "policy":{
    "one_record_per_article":True,
    "visible_statuses":["Canon","Owner Reconstruction","Proposal","Open Question"],
    "provenance_is_separate":True,
    "private_sources_are_not_copied":True
  },
  "articles":articles,
  "categories":categories,
  "gallery":gallery
}
out=DATA/"index.json"
out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print(f"Built {len(articles)} article records, {len(categories)} categories ({sum(not c['article_ids'] for c in categories)} empty), {len(gallery)} gallery records.")
