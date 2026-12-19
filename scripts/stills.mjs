import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const times = process.argv.slice(2).map(Number);
const root = '.';
const bundleLocation = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const composition = await selectComposition({serveUrl: bundleLocation, id: 'RankingClimbMotion'});
for (const t of times) {
  const frame = Math.round(t * 30);
  await renderStill({
    composition,
    serveUrl: bundleLocation,
    output: `/tmp/mf2/mine_${t}.png`,
    frame,
    imageFormat: 'png',
  });
  console.log('still', t, frame);
}
