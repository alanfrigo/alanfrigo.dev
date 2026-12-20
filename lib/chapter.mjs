// Each section morph starts just before it enters the viewport. The final
// monogram must finish at the scroll limit, even with a short contact section.
export function getChapter(tops, scroll, height, end) {
  let chapter = 0;
  let previous = 0;
  for (let i = 1; i < tops.length; i++) {
    const last = i === tops.length - 1;
    const stop = last
      ? Math.min(end, tops[i] - height * 0.08)
      : tops[i] - height * 0.64;
    const start = i === 1 ? 0 : Math.max(previous, stop - height * 0.12);
    if (scroll <= start) break;
    const finish = last ? end : stop + height * 0.62;
    chapter += Math.min(1, (scroll - start) / Math.max(1, finish - start));
    previous = stop;
  }
  return chapter;
}
