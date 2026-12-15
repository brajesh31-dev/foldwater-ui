import { cp, copyFile, readFile, mkdir, rm, writeFile } from 'node:fs/promises';
const dirs=['crease-release','ripple-trim','wick-gate','deckle-width','register-press','size-bath','ferrule-wind','glaze-selector'];
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','gallery.css','foldwater-ui.js','LICENSE','llm.txt','llms.txt','ACCESSIBILITY.md','README.md','RELEASE.md','SECURITY.md','CHANGELOG.md','QUICKSTART.md','CONTRIBUTING.md','CODE_OF_CONDUCT.md','SUPPORT.md','AUTHORS.md','MAINTAINERS.md','NOTICE.md','PRIVACY.md','DISCLAIMER.md','COMPATIBILITY.md'])await copyFile(file,'dist/'+file);
await cp('docs','dist/docs',{recursive:true});
await cp('examples','dist/examples',{recursive:true});
await writeFile('dist/.nojekyll','');
const sha=process.env.GITHUB_SHA??null;
if(sha!==null && !/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid GITHUB_SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
for(const slug of dirs){
  await mkdir('dist/'+slug);
  for(const file of ['index.html','README.md','LICENSE',slug+'.js'])await copyFile(slug+'/'+file,'dist/'+slug+'/'+file);
}
