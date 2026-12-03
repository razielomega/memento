import { declareIndexPlugin, ReactRNPlugin, Rem } from '@remnote/plugin-sdk';

const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwjqa7J8CdtHff4-KPZ5MoEM29YGWPk1UX8SkiP4D1ZzG91axJ-Ww6yzMnZ8gSGL8Hn/exec";

async function crawlRem(plugin: ReactRNPlugin, rem: Rem, visited = new Set<string>(), depth = 0): Promise<any> {
  if (!rem || visited.has(rem._id) || depth > 5) return null;
  visited.add(rem._id);

  const text = await plugin.richText.toString(rem.text);
  const children = await rem.getChildrenRem();
  const refs = await rem.remsReferencedByThisRem();

  const resolvedChildren = (await Promise.all(
    children.map((c) => crawlRem(plugin, c, visited, depth + 1))
  )).filter(Boolean);

  const resolvedRefs = (await Promise.all(
    refs.map((r) => crawlRem(plugin, r, visited, depth + 1))
  )).filter(Boolean);

  return { id: rem._id, text, children: resolvedChildren, links: resolvedRefs };
}

async function onActivate(plugin: ReactRNPlugin) {
  await plugin.app.registerCommand({
    id: 'sync-to-online-json',
    name: 'Sync Focused Rem Tree to Online JSON',
    action: async () => {
      const focused = await plugin.focus.getFocusedRem();
      if (!focused) {
        await plugin.app.toast("Focus a Rem or Document first!");
        return;
      }

      await plugin.app.toast("Crawling links and uploading...");
      const tree = await crawlRem(plugin, focused);

      // Use text/plain to avoid browser CORS preflight issues with Google Apps Script
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(tree),
      });

      await plugin.app.toast("Synced to online JSON!");
    },
  });
}

declareIndexPlugin(onActivate, async () => {});
