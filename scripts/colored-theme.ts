const tones: Record<string, string> = {
  FileAudio: 'orange', FileCsv: 'green', FileDoc: 'blue',
  FileHtml: 'neutral', FileMd: 'neutral', FilePptx: 'red',
  FileTxt: 'neutral', FileVideo: 'purple', FileXls: 'green',
};

// Only transform the file artwork exported by Figma. Other Colored icons keep their own palette.
export function themeFileIcon(name: string, source: string): string {
  const tone = tones[name];
  if (!tone) return source;

  const paper = /<g opacity="0\.3">\s*<path opacity="0\.3" ([^>]+\/)>\s*<\/g>/;
  const base = source.match(paper);
  const color = base?.[1].match(/fill="(#[\da-f]{6})"/i)?.[1];
  // The badge immediately precedes the white lettering, including on sheets
  // where Figma draws the table grid after the lettering.
  const badge = /<path [^>]+\/>\s*(?=<path [^>]*fill="white")/g;
  const matches = source.match(badge)?.filter(path => !path.includes('fill="white"'));
  if (!color || matches?.length !== 1 || !matches[0].includes(`fill="${color}"`)) {
    throw new Error(`${name}: unexpected Figma paper or badge layers. Check colored-theme.ts.`);
  }

  const ink = `var(--bs-icon-file-${tone}, ${color})`;
  return source
    .replace(paper, '<path opacity="var(--bs-icon-file-paper-opacity, 0.09)" $1>')
    .replace(matches[0], matches[0].replace(color, `var(--bs-icon-file-${tone}-badge, ${ink})`))
    .replaceAll(`fill="${color}"`, `fill="${ink}"`)
    .replaceAll('fill="white"', 'fill="var(--bs-icon-file-label, white)"');
}
