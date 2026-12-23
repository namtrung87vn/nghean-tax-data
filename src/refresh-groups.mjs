import { collectAllNews, collectAllDocs, collectDnrrvt, collectTthc, collectFeedback, collectDvc, collectVideos } from './collector.mjs';
import { closeBrowser } from './browser-fetcher.mjs';
const groups = { news:[collectAllNews], docs:[collectAllDocs], risk:[collectDnrrvt], tthc:[collectTthc,collectFeedback], other:[collectDvc,collectVideos] };
const mode = process.env.MODE || 'full';
const jobs = mode === 'full' ? Object.values(groups).flat() : groups[mode];
if (!jobs) throw new Error(`Mode không hợp lệ: ${mode}`);
for (const job of jobs) {
  try { await job(); } catch (e) { console.error(job.name, e.message); }
  finally { await closeBrowser(); }
}
