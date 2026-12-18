// Makes short silent loop clips for the hero, tiles and video lists.
//   npm run media                     fetch straight from Google Drive
//   npm run media -- ~/Downloads/Video   use a downloaded copy of the Drive folder
// Needs ffmpeg. Existing clips are skipped; delete one to remake it.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { karya } from '../src/data/karya.js';
import { situs } from '../src/data/situs.js';

const folder = process.argv[2];
const out = 'public/klip';
mkdirSync(out, { recursive: true });

const nomor = (dir, n) => {
  const f = readdirSync(dir).filter((x) => !x.startsWith('.'));
  return f.find((x) => parseInt(x) === n);
};
function sumber(id, urutan, i) {
  if (!folder) return `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
  if (urutan < 0) return join(folder, '_SHOWREEL', 'Showreel.mp4');
  const sub = nomor(folder, urutan);
  if (!sub) return null;
  const dir = join(folder, sub);
  const f = nomor(dir, i + 1) ?? (i === 0 ? readdirSync(dir).find((x) => /\.mp4$/i.test(x)) : null);
  return f && join(dir, f);
}
const durasi = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }));
let gagal = 0;
function klip(nama, src, { mulai, detik, sisi }) {
  const tujuan = join(out, `${nama}.mp4`), tmp = join(out, `${nama}.tmp.mp4`);
  if (existsSync(tujuan)) return console.log('skip  ', nama);
  try {
    if (!src || (folder && !existsSync(src))) throw new Error('file not found');
    const dur = durasi(src);
    const ss = Math.max(0, Math.min(dur * mulai, dur - detik));
    const vf = `scale='if(gt(iw,ih),min(${sisi},iw),-2)':'if(gt(iw,ih),-2,min(${sisi},ih))',fps=25`;
    const enc = ['-t', String(detik), '-an', '-vf', vf, '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', tmp];
    // Some files fail on a fast seek, so check the result and fall back to slower ways.
    const cara = [
      ['-ss', ss.toFixed(2), '-i', src],
      ['-i', src, '-ss', ss.toFixed(2)],
      ['-i', src],
    ];
    const beres = cara.some((masuk) => {
      try {
        execFileSync('ffmpeg', ['-v', 'error', '-y', ...masuk, ...enc]);
        return durasi(tmp) > 1;
      } catch { return false; }
    });
    if (!beres) throw new Error('could not decode video');
    renameSync(tmp, tujuan);
    console.log('done  ', nama);
  } catch (e) {
    gagal++;
    rmSync(tmp, { force: true });
    console.error('FAILED', nama, '-', String(e.message).split('\n')[0]);
  }
}
klip('showreel', sumber(situs.showreel, -1), { mulai: 0, detik: 30, sisi: 1600 });
karya.forEach((k, u) => k.video.forEach(([, id], i) =>
  klip(`${k.slug}-${i + 1}`, sumber(id, u, i), { mulai: 0.35, detik: 8, sisi: 960 })));
if (gagal) { console.error(`${gagal} clips failed.`); process.exitCode = 1; }
