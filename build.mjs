import {readFile, writeFile} from 'node:fs/promises';
const read = p => readFile(new URL(p, import.meta.url), 'utf8');
const [template,css,...parts]=await Promise.all(['src/index.tpl','src/style.css','src/content.js','src/ui.js','src/studio-ui.js','src/studio.js','src/app.js'].map(read));
const js=parts.join('\n');
if (/<\/script/i.test(js)||/<\/style/i.test(css)) throw Error('Unexpected inline closing tag');
const html=template.replace('@@CSS@@',()=>css).replace('@@JS@@',()=>js);
await writeFile(new URL('index.html',import.meta.url),html);
console.log('Built index.html', Buffer.byteLength(html), 'bytes');
