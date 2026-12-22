# render-videos

The public render farm for the channel's videos. A public repository gets unlimited GitHub Actions minutes.

**What is in this repository:** only the render workflow and the frame renderer (`tools/render_seg.js`).

**Where the episodes come from:** the episodes stay in the private repository `corrida-monstros`. Each run downloads only the chosen episode folder with the `RENDER_TOKEN` secret, renders it, and deletes it from the machine.

**How to use it:** Actions → **Render video** → Run workflow. Fill in:
- the episode folder (for example `canal_encolhido/ep02_dino`);
- the fps;
- how many machines run in parallel.

The MP4 appears in the run's **Artifacts** and stays there for 1 day.

**One-time setup:**
1. Create a fine-grained token with access only to `corrida-monstros` and the permission Contents: Read-only.
2. Save it here under Settings → Secrets and variables → Actions → `RENDER_TOKEN`.
