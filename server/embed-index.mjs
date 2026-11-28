import fs from 'node:fs';
import path from 'node:path';

const distIndexPath = path.resolve(process.cwd(), 'dist', 'index.html');
const outFilePath = path.resolve(process.cwd(), 'server', 'generatedIndexHtml.ts');

if (fs.existsSync(distIndexPath)) {
  const html = fs.readFileSync(distIndexPath, 'utf-8');
  const fileContent = `// Auto-generated from dist/index.html during npm run build\nexport const GENERATED_INDEX_HTML = ${JSON.stringify(html)};\n`;
  fs.writeFileSync(outFilePath, fileContent, 'utf-8');
  console.log('Embedded dist/index.html into server/generatedIndexHtml.ts');
} else {
  console.warn('dist/index.html not found; skipping embed-index step.');
}
