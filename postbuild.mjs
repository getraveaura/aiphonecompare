// Write sitemap, robots, llms.txt, and the stories feed. Pages are served at the domain root.
import fs from 'node:fs'; import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { renderFeed, renderPriceFeed } from './src/lib/feed.mjs';
import { getLandings } from './src/lib/landings.mjs';
import { DFY_PATH, DFY_SUMMARY, TEARDOWN } from './src/lib/offers.mjs';
import { DFY_INDUSTRIES, dfyIndustryPath } from './src/lib/dfy-industries.mjs';
import { AUDIT_PATH, AUDIT_SUMMARY, showAuditLinks } from './src/lib/audit.mjs';
import { getBestGuides } from './src/lib/best-guides.mjs';
import { getAlternatives, getBudgets, ALTERNATIVES_INDEX } from './src/lib/alternatives.mjs';
import { money } from './src/lib/starting-price.mjs';
import { costLlmsBlurb, bestLlmsBlurb, latestVerifiedDate } from './src/lib/quotable.mjs';
import { STATS_PATH, buildPricingStats, statsKeyFacts } from './src/lib/pricing-stats.mjs';
import { indexRows } from './src/lib/price-index.mjs';
import { changePath } from './src/lib/price-changes.mjs';
import { AI_BOTS, renderRobots, chooseLastmod } from './src/lib/seo-files.mjs';
const SITE='https://aiphonecompare.com';
const vendors=JSON.parse(fs.readFileSync('src/data/vendors.json','utf8'));
const urls=[];
const htmlFor={}; // url -> built HTML file, for per-page lastmod
// Pages that carry <meta name="robots" content="noindex"> (drafts) stay out of the sitemap and IndexNow payload.
const isNoindex=p=>/<meta name="robots" content="[^"]*noindex/.test(fs.readFileSync(p,'utf8'));
const walk=d=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p);else if(f.endsWith('.html')&&!isNoindex(p)){
 const u=SITE+'/'+path.relative('dist',p).replace(/index\.html$/,'');urls.push(u);htmlFor[u]=p;}}};
walk('dist');
// Pages that are not live yet must never reach the sitemap or IndexNow payload.
for(const [live,p] of [[showAuditLinks(),AUDIT_PATH]]){
 if(!live&&urls.includes(SITE+p))throw new Error(`${p} is not live but is indexable; it must render noindex,nofollow`);}
const latest=(vendors.map(v=>v.last_checked).filter(Boolean).sort().at(-1))||'2026-11-04';
const costModels=JSON.parse(fs.readFileSync('src/data/cost-models.json','utf8'));
const verified=latestVerifiedDate(vendors, costModels);
fs.mkdirSync('dist/data',{recursive:true});
const publicVendors=vendors.map(v=>({
  name:v.name,
  slug:v.slug,
  industries:v.industries||[],
  starting_price:v.starting_price||'',
  price_source_url:(v.sources||[])[0]||'',
  last_checked:v.last_checked||'',
  plan_notes:v.notes||'',
}));
fs.writeFileSync('dist/data/vendors.json',JSON.stringify(publicVendors,null,2)+'\n');
const csvCols=['name','slug','industries','starting_price','price_source_url','last_checked','plan_notes'];
const cell=v=>{const s=v==null?'':Array.isArray(v)?v.join('|'):String(v);return /[",\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;};
fs.writeFileSync('dist/data/vendors.csv',[csvCols.join(','),...publicVendors.map(v=>csvCols.map(k=>cell(v[k])).join(','))].join('\n')+'\n');
const stories=JSON.parse(fs.readFileSync('src/data/stories.json','utf8'));
const priceLog=JSON.parse(fs.readFileSync('src/data/price-changes.json','utf8'));
const updated=new Date().toISOString().slice(0,10);
fs.writeFileSync('dist/feed.xml',renderFeed({stories,changes:priceLog,site:SITE,updated}));
fs.mkdirSync('dist/price-changes',{recursive:true});
fs.writeFileSync('dist/price-changes/feed.xml',renderPriceFeed({changes:priceLog,site:SITE,updated}));
const ind=k=>vendors.filter(v=>v.industries.includes(k)).map(v=>v.name).join(', ');
const mdCell=md=>String(md??'').replace(/\|/g,'/').replace(/\s+/g,' ').trim();
const vendorName=slug=>(vendors.find(v=>v.slug===slug)||{}).name||slug;
const storyLines=stories.map(s=>`- [${mdCell(s.title)}](${SITE}/stories/${s.slug}/) (${(s.sources&&s.sources[0]&&s.sources[0].date)||s.added}): ${mdCell(s.sourceLabel)}`).join('\n');
const changeLines=priceLog.changes.map(c=>`- [${mdCell(vendorName(c.vendorSlug))} price change](${SITE}${changePath(c)}) (observed ${c.observed}): ${mdCell(c.summary)}`).join('\n');
const priceCell=v=>mdCell(v.starting_price)||'not published';
const baaCell=v=>mdCell(v.hipaa_baa)||'not stated';
// Offer pages for llms.txt / llms-full.txt. The audit page is listed only once live.
const offerLines=[...DFY_INDUSTRIES.map(i=>({title:i.title,path:dfyIndustryPath(i.slug),summary:''})),
 ...(showAuditLinks()?[{title:'Free call coverage check',path:AUDIT_PATH,summary:AUDIT_SUMMARY}]:[]),
 {title:TEARDOWN.name,path:TEARDOWN.path,summary:`For companies that sell AI phone answering: how your prices and AI-search visibility compare with rivals, plus 5 fixes. $${TEARDOWN.price} one-time, ${TEARDOWN.refundDays}-day full refund.`}];
const bestGuideLines=getBestGuides().map(g=>`- [${g.h1}](${SITE}${g.path})${g.llms?`: ${g.llms}`:''}`);
const bestGuideMd=bestGuideLines.join('\n');
// Alternatives and budget pages: one factual line each, counted from vendors.json.
const altLine=p=>`${p.count} alternatives listed for the same industries${p.base!=null?`; ${p.cheaperCount} publish a lower starting price than ${p.target.vendor.name}'s ${money(p.base)}/mo on their own site`:''}; ${p.unpublishedCount} do not publish a price. Checked ${p.latest}.`;
const budgetLine=b=>`${b.count} AI receptionists whose own website lists a starting plan at or under ${b.cap}, sorted by price${b.lowest?`, from ${b.lowest.status.display} (${b.lowest.vendor.name})`:''}. Add-ons, per-seat prices and prices not on the vendor's own site are not counted. Checked ${b.latest}.`;
const altPages=getAlternatives(); const budgetPages=getBudgets();
const altMd=[`- [AI receptionist alternatives](${SITE}${ALTERNATIVES_INDEX}): index of the alternatives pages`,...altPages.map(p=>`- [${p.target.vendor.name} alternatives](${SITE}${p.path}): ${altLine(p)}`)].join('\n');
const budgetMd=budgetPages.map(b=>`- [${b.h1}](${SITE}${b.path}): ${budgetLine(b)}`).join('\n');
const altFull=[`- ${SITE}${ALTERNATIVES_INDEX}: index of the alternatives pages`,...altPages.map(p=>`- ${SITE}${p.path}: ${altLine(p)}`),...budgetPages.map(b=>`- ${SITE}${b.path}: ${budgetLine(b)}`)].join('\n');
const bestGuideUrls=getBestGuides().map(g=>`- ${SITE}${g.path}`).join('\n');
const offerMd=offerLines.map(o=>`- [${o.title}](${SITE}${o.path})${o.summary?`: ${o.summary}`:''}\n`).join('');
const offerFull=offerLines.map(o=>`- ${SITE}${o.path}${o.summary?`: ${o.summary}`:''}\n`).join('');
fs.writeFileSync('dist/llms.txt',`# aiphonecompare\n\n> The independent, verified price comparison for AI receptionists. Compares ${vendors.length} AI receptionists / AI phone answering services by industry (dental, legal, plumbing, medical, property management). Rankings are not for sale. Each listing shows starting price, billing model, free trial, human handoff, HIPAA/BAA and integrations, with source links and a last-checked date. Blank fields mean not verified. Sponsored placements are always labeled and never change data.\n\nLast verified: ${verified}. Price index with sources: ${SITE}/price-index/\n\n## Key facts\n${statsKeyFacts(buildPricingStats()).map(line=>`- ${line}`).join('\n')}\n- [AI receptionist pricing statistics](${SITE}${STATS_PATH})\n\n## Industries\n- [Dental](${SITE}/industries/dental/): ${ind('dental')}\n- [Legal](${SITE}/industries/legal/): ${ind('legal')}\n- [Plumbing](${SITE}/industries/plumbing/): ${ind('plumbing')}\n- [Medical](${SITE}/industries/medical/): ${ind('medical')}\n- [Property management](${SITE}/industries/property-management/): ${ind('property')}\n- [Chiropractic](${SITE}/industries/chiropractic/): ${ind('chiropractic')}\n- [Auto repair](${SITE}/industries/auto-repair/): ${ind('auto')}\n\n## After hours and virtual receptionist\n- [After hours answering service](${SITE}/after-hours/): which listings state after-hours or 24/7 coverage, with the recorded starting price and check date\n- [Virtual receptionist vs AI receptionist](${SITE}/ai-vs-virtual-receptionist/): how a live service and an AI service charge, and a short checklist. Monthly totals at 50, 150 and 300 calls stay on ${SITE}/cost/ai-vs-live-receptionist/\n\n## Industry guides\n${bestGuideMd}\n- [AI receptionist cost for a 3-tech HVAC shop](${SITE}/cost/hvac-shop/)\n- [Cost of a missed call, from sourced stories](${SITE}/cost/missed-call/)\n\n## Best by budget\n${budgetMd}\n\n## Alternatives\n${altMd}\n\n## Key pages\n- [What it costs](${SITE}/cost/): ${costLlmsBlurb()}\n- [Best AI phone receptionists](${SITE}/best/ai-phone-receptionists/): ${bestLlmsBlurb()}\n- [Cost calculator](${SITE}/cost/calculator/)\n- [Answering service pricing comparison](${SITE}/cost/billing-models/): how companies charge per minute, per call, flat monthly, per seat, or per location, with sourced prices\n- [Phone answering service cost](${SITE}/cost/ai-vs-live-receptionist/): how much a phone answering service costs, comparing sourced AI answering service prices with sourced live answering service prices at 50, 150 and 300 calls\n- [Are you overpaying? Price check](${SITE}/overpaying/): compare what you pay with published plans at your call volume\n- [All pricing](${SITE}/pricing/)\n- [Price index](${SITE}/price-index/): every verified starting price with its source and date, plus logged changes\n- [AI answering service](${SITE}/ai-answering-service/)\n- [Small business](${SITE}/small-business/)\n- [Medical practices](${SITE}/industries/medical/)\n- [Call recording consent by state](${SITE}/call-recording-consent-by-state/)\n- [Missed-call calculator](${SITE}/missed-call-calculator/)\n- [Vendors](${SITE}/vendors/)\n- [Real stories](${SITE}/stories/)\n- [Price changes](${SITE}/price-changes/)\n- [Match a tool](${SITE}/match/)\n- [Done-for-you setup](${SITE}${DFY_PATH}): ${DFY_SUMMARY}
${offerMd}${getLandings().map((page) => `- [${page.h1}](${SITE}${page.path})`).join('\n')}\n- [Stories and price feed](${SITE}/feed.xml)
- [Price-change feed](${SITE}/price-changes/feed.xml)\n- [Full pricing table](${SITE}/llms-full.txt)\n- [Open dataset](${SITE}/data/) ([CSV](${SITE}/data/vendors.csv), [JSON](${SITE}/data/vendors.json), CC BY 4.0)\n- [How we rank](${SITE}/about/)
- [We called the demo lines](${SITE}/demo-call-test/): one call to each public demo line on Saturday night, 5 December 2026
- [California's 2027 AI phone rules](${SITE}/california-ai-phone-rules-2027/): general information, not legal advice, on AB 1609, the 2025 health-message rule, AB 1979, and SB 574
- [Listed badge](${SITE}/badge/)\n\n## Vendors\n${vendors.map(v=>`- [${v.name}](${SITE}/vendors/${v.slug}/): ${v.starting_price||'price not verified'}`).join('\n')}\n\n## Stories\n\nSourced accounts of businesses using an AI receptionist. Date is the primary source date.\n\n${storyLines}\n\n## Price changes\n\nTracking started ${priceLog.trackingStarted}. Each page lists its dated sources.\n\n${changeLines}\n`);
const sourceType=Object.fromEntries(indexRows(vendors).map(r=>[r.slug,r.sourceType]));
const tableRows=vendors.map(v=>`| ${mdCell(v.name)} | ${priceCell(v)} | ${mdCell(v.billing_model)||'not published'} | ${baaCell(v)} | ${mdCell((v.industries||[]).join(', '))} | ${mdCell(v.last_checked)} | ${mdCell((v.sources||[])[0])} | ${sourceType[v.slug]} |`).join('\n');
fs.writeFileSync('dist/llms-full.txt',`# aiphonecompare pricing table\n\n> Independent directory of ${vendors.length} AI receptionists. Rankings are not for sale. Sponsored spots are labeled on the site and do not change this table. A blank in the product data is written here as "not published" or "not stated". Every price is the text recorded from the vendor's own page or a cited source, with the source URL and the date it was checked. This file is generated from src/data/vendors.json.\n\nChecked through ${verified}.\n\n## Key facts\n${statsKeyFacts(buildPricingStats()).map(line=>`- ${line}`).join('\n')}\n- ${SITE}${STATS_PATH}\n\n## Pages\n- ${SITE}/industries/medical/\n- ${SITE}/industries/property-management/\n- ${SITE}/industries/chiropractic/\n- ${SITE}/industries/auto-repair/\n- ${SITE}/after-hours/\n- ${SITE}/ai-vs-virtual-receptionist/\n- ${SITE}/industries/dental/\n- ${SITE}/industries/legal/\n- ${SITE}/industries/plumbing/\n- ${SITE}/best/\n${bestGuideUrls}\n${altFull}\n- ${SITE}/cost/hvac-shop/\n- ${SITE}/cost/missed-call/\n- ${SITE}/call-recording-consent-by-state/\n- ${SITE}/pricing/\n- ${SITE}/price-index/\n- ${SITE}/data/\n- ${SITE}/stories/\n- ${SITE}/demo-call-test/\n- ${SITE}/california-ai-phone-rules-2027/\n- ${SITE}/price-changes/\n- ${SITE}/cost/: ${costLlmsBlurb()}\n- ${SITE}/best/ai-phone-receptionists/: ${bestLlmsBlurb()}\n- ${SITE}/cost/calculator/\n- ${SITE}/cost/billing-models/\n- ${SITE}/cost/ai-vs-live-receptionist/: phone answering service cost, AI answering services compared with live answering services at 50, 150 and 300 calls\n- ${SITE}/overpaying/\n- ${SITE}/match/\n- ${SITE}/vendors/\n- ${SITE}${DFY_PATH}: done-for-you setup. ${DFY_SUMMARY}\n${offerFull}${getLandings().map((page) => `- ${SITE}${page.path}`).join('\n')}\n\n## Stories\n\nSourced accounts. A blank cost or catch in the product data is "not stated" on the page. Vendor-published pieces are labeled on the page.\n\n${stories.map(s=>`- [${s.title}](${SITE}/stories/${s.slug}/) (${(s.sources&&s.sources[0]&&s.sources[0].date)||s.added}): ${s.sourceLabel}`).join('\n')}\n\n## Price changes\n\nTracking started ${priceLog.trackingStarted}. ${priceLog.changes.length} logged change${priceLog.changes.length===1?'':'s'}.\n\n${priceLog.changes.map(c=>`- [${c.vendorSlug}](${SITE}${changePath(c)}) observed ${c.observed}`).join('\n')}\n\n## Verified pricing\n\nSource type: "Vendor page" when the source is on the vendor's website domain, "Third-party" when it is on another site, "Not classified" when no vendor website is on file.\n\n| Vendor | Starting price | Billing | HIPAA / BAA | Industries | Last checked | Source | Source type |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n${tableRows}\n`);
// Alternatives and budget pages must reach the sitemap and the IndexNow ping list.
for(const p of [...altPages.map(x=>x.path),...budgetPages.map(x=>x.path),'/best/multilingual/','/best/under-50/','/industries/property-management/','/after-hours/','/ai-vs-virtual-receptionist/','/cost/billing-models/','/demo-call-test/','/california-ai-phone-rules-2027/']){
 if(!urls.includes(SITE+p))throw new Error(`${p} is missing from the sitemap / IndexNow list`);}
// Non-HTML files stay on the site and in llms.txt. They are not sitemap URLs.
const fileUrls=[SITE+'/data/vendors.csv',SITE+'/data/vendors.json',SITE+'/llms.txt',SITE+'/llms-full.txt',SITE+'/feed.xml',SITE+'/price-changes/feed.xml'];
// llms files print latestVerifiedDate. Their lastmod follows that date, not the
// newest vendor listing date, which can be older than the file's own header.
const datedFiles={[`${SITE}/llms.txt`]:verified,[`${SITE}/llms-full.txt`]:verified};
// Last content change for a page that does not print its own date. Story pages
// use the day the story was added. Other pages use the last commit that touched
// their source. A shallow checkout has no older commits, so it must not guess.
const shallow=(()=>{try{return execFileSync('git',['rev-parse','--is-shallow-repository'],{encoding:'utf8'}).trim()==='true';}catch{return true;}})();
const gitDay=file=>{if(shallow||!fs.existsSync(file))return '';try{const out=execFileSync('git',['log','-1','--format=%cs','--',file],{encoding:'utf8'}).trim();return /^\d{4}-\d{2}-\d{2}$/.test(out)?out:'';}catch{return '';}};
const contentDay=siteUrl=>{
 const pathName=siteUrl.slice(SITE.length);
 const storySlug=pathName.match(/^\/stories\/([^/]+)\/$/);
 if(storySlug){const item=stories.find(s=>s.slug===decodeURIComponent(storySlug[1]));if(item&&item.added)return item.added;}
 if(pathName==='/stories/')return stories.map(s=>s.added).filter(Boolean).sort().at(-1)||'';
 if(shallow)return '';
 const rel=pathName.replace(/\/$/,'');
 const files=[`src/pages${rel||'/index'}.astro`,`src/pages${rel}/index.astro`];
 if(pathName.startsWith('/done-for-you/')&&pathName!=='/done-for-you/')files.push('src/pages/done-for-you/[industry].astro','src/lib/dfy-industries.mjs','src/lib/offers.mjs');
 if(pathName.startsWith('/price-changes/')&&pathName!=='/price-changes/')files.push('src/pages/price-changes/[id].astro','src/data/price-changes.json');
 const days=files.map(gitDay).filter(Boolean).sort();
 return days.at(-1)||'';
};
const lastmodFor=u=>{
 const html=htmlFor[u]?fs.readFileSync(htmlFor[u],'utf8'):'';
 const day=chooseLastmod({html,explicit:datedFiles[u]||'',contentDay:html?contentDay(u):'',vendorLatest:html?'':latest});
 if(!day)throw new Error(`${u} has no real lastmod. Give the page a modified date, or build from a full git history.`);
 return day;
};
const sitemapXml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.sort().map(u=>`<url><loc>${u}</loc><lastmod>${lastmodFor(u)}</lastmod></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync('dist/sitemap.xml',sitemapXml);
fs.writeFileSync('dist/sitemap-0.xml',sitemapXml);
fs.writeFileSync('dist/robots.txt',renderRobots(AI_BOTS,SITE));
const keyFile=fs.readdirSync('public').find(f=>/^[a-f0-9]{16,128}\.txt$/.test(f));
if(keyFile){
  const key=fs.readFileSync(path.join('public',keyFile),'utf8').trim();
  fs.writeFileSync('indexnow-payload.json',JSON.stringify({host:'aiphonecompare.com',key,keyLocation:`${SITE}/${key}.txt`,urlList:[...urls,...fileUrls]},null,2)+'\n');
}
// Every JSON-LD block in the built HTML must parse. Fails the build otherwise.
// A non-vendor page must not emit Product, Offer, or AggregateOffer. Those
// nodes stay on /vendors/<slug>/ only.
let jsonldBlocks=0;const jsonldErrors=[];
const ldRe=/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
const merchantTypes=new Set(['Product','Offer','AggregateOffer']);
const walkMerchant=(node,found)=>{
 if(!node||typeof node!=='object')return;
 if(Array.isArray(node)){for(const item of node)walkMerchant(item,found);return;}
 const type=node['@type'];
 const types=Array.isArray(type)?type:[type];
 for(const name of types) if(merchantTypes.has(name)) found.push(name);
 for(const value of Object.values(node)) walkMerchant(value,found);
};
const isVendorDetail=p=>/\/vendors\/[^/]+\/index\.html$/.test(p.replace(/\\/g,'/'));
const checkLd=d=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())checkLd(p);else if(f.endsWith('.html')){
 const html=fs.readFileSync(p,'utf8');for(const m of html.matchAll(ldRe)){jsonldBlocks++;try{const data=JSON.parse(m[1]);if(!isVendorDetail(p)){const found=[];walkMerchant(data,found);if(found.length)jsonldErrors.push(`${p}: merchant ${found.join(', ')} on a non-vendor page`);}}catch(e){jsonldErrors.push(`${p}: ${e.message}`);}}}}};
checkLd('dist');
if(jsonldErrors.length)throw new Error(`Invalid JSON-LD in ${jsonldErrors.length} block(s):\n${jsonldErrors.join('\n')}`);
console.log('postbuild: JSON-LD ok,',jsonldBlocks,'blocks');
console.log('postbuild:',urls.length,'pages');
const reportUrl=`${SITE}/reports/ai-receptionist-pricing-november-2026/`;
if(!urls.includes(reportUrl))throw new Error(`${reportUrl} is missing from the sitemap / IndexNow list`);
const statsUrl=`${SITE}${STATS_PATH}`;
if(!urls.includes(statsUrl))throw new Error(`${statsUrl} is missing from the sitemap / IndexNow list`);
const reportLine=`\n## Monthly price report\n- [AI receptionist prices, November 2026](${reportUrl}): verified starting prices and the November 2026 price-change list, counted from the public dataset\n`;
fs.appendFileSync('dist/llms.txt',reportLine);
fs.appendFileSync('dist/llms-full.txt',reportLine);
