// Blocks from a public are.na channel, newest first, read at build time.
export type Block = { title: string; href: string; img?: string };

export async function getArena(slug: string, per = 24): Promise<Block[]> {
  if (!slug) return [];
  try {
    const res = await fetch(`https://api.are.na/v2/channels/${slug}/contents?per=${per}&direction=desc&sort=position`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { contents = [] } = await res.json();
    return contents.map((b: any) => ({
      title: b.title || b.generated_title || b.source?.title || 'untitled',
      href: b.source?.url || `https://www.are.na/block/${b.id}`,
      img: b.image?.display?.url,
    }));
  } catch (e) {
    console.warn(`[arena] skipped: ${e}`);
    return [];
  }
}
