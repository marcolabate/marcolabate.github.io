import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('out');
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const pages=walk(root).filter(p=>p.endsWith('.html'));
const failures=[];
for(const file of pages){
 const html=fs.readFileSync(file,'utf8');
 if((html.match(/<h1(?:\s|>)/g)||[]).length!==1) failures.push(`${path.relative(root,file)}: expected one h1`);
 for(const match of html.matchAll(/(?:href|src)="(\/[^"?#]*)(?:\?[^"#]*)?(?:#[^"]*)?"/g)){
  const pathname=decodeURIComponent(match[1]);
  if(pathname.startsWith('//')) continue;
  const target=path.join(root,pathname);
  if(!fs.existsSync(target)&&!fs.existsSync(path.join(target,'index.html'))) failures.push(`${path.relative(root,file)}: missing ${pathname}`);
 }
 for(const match of html.matchAll(/href="#([^"]+)"/g)){
  if(!html.includes(`id="${match[1]}"`)) failures.push(`${path.relative(root,file)}: missing anchor ${match[1]}`);
 }
}
if(!fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').includes('/qa-evidence/')) failures.push('QA Evidence missing from sitemap');
if(failures.length){console.error([...new Set(failures)].join('\n'));process.exitCode=1}else console.log(`PASS: ${pages.length} exported HTML files; local links, media, page anchors, one h1 per page, and QA Evidence sitemap entry.`);
