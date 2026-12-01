/**
 * Collect GitHub links found in LinkedIn posts and their comments.
 *
 * Usage: open the profile's recent activity page, paste this file into the
 * browser devtools console, then await scrapeGithubLinks('profile-slug').
 */
async function scrapeGithubLinks(profile) {
  if (!profile || !/^[a-zA-Z0-9-]+$/.test(profile)) {
    throw new Error('Pass the LinkedIn profile slug, e.g. scrapeGithubLinks("jane-doe").');
  }

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const click = async (element) => {
    if (!element) return false;
    element.click();
    await sleep(700);
    return true;
  };

  // LinkedIn's activity feed often scrolls inside a nested container, and its
  // height changes as older posts load. Re-find the scroll target each pass.
  const findFeedScroller = () => {
    const candidates = [...document.querySelectorAll('main, [role="main"], .scaffold-finite-scroll, .scaffold-finite-scroll__content, body, html')];
    return candidates
      .map((element) => ({ element, overflow: element.scrollHeight - element.clientHeight }))
      .filter(({ element, overflow }) => overflow > 100 && getComputedStyle(element).overflowY !== 'hidden')
      .sort((a, b) => b.overflow - a.overflow)[0]?.element || document.scrollingElement;
  };

  let unchangedPasses = 0;
  let previousPostCount = 0;
  for (let i = 0; i < 30 && unchangedPasses < 5; i += 1) {
    const scroller = findFeedScroller();
    scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    await sleep(1800);
    const postCount = document.querySelectorAll('div[data-lazy-mount-id]').length;
    unchangedPasses = postCount > previousPostCount ? 0 : unchangedPasses + 1;
    previousPostCount = postCount;
  }

  const posts = [...document.querySelectorAll('div[data-lazy-mount-id]')];
  const links = new Set();
  for (const post of posts) {
    await click(post.querySelector('button[aria-label="Comment"]'));
    for (let i = 0; i < 5; i += 1) {
      const more = post.querySelector('#arrows-diagonal-up-down-out-outline-small')?.parentElement;
      if (!(await click(more))) break;
    }
    // LinkedIn may render comment panels outside the post element.
    document.querySelectorAll('a[aria-label*="github.com"]').forEach((anchor) => {
      const label = anchor.getAttribute('aria-label');
      if (label) links.add(label.trim());
    });
  }

  const csv = ['github_link', ...[...links].map((value) => `"${value.replaceAll('"', '""')}"`)].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${profile}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);

  console.log(`Collected ${links.size} unique GitHub links from ${posts.length} posts.`);
  return [...links];
}
