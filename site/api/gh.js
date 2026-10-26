// GitHub repos + contribution calendar, fetched server-side and cached on Vercel's CDN.
// Every visitor shares one upstream call per hour, so per-IP GitHub limits (CGNAT, campus wifi) never bite.
const GH = { 'User-Agent': 'vatsa-portfolio', Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) GH.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;

const get = (url, headers) => fetch(url, { headers }).then(r => { if (!r.ok) throw new Error(url + ' HTTP ' + r.status); return r.json(); });

module.exports = async (req, res) => {
  const [repos, days] = await Promise.allSettled([
    Promise.all([1, 2].map(p => get('https://api.github.com/users/Vatsa10/repos?per_page=100&sort=pushed&page=' + p, GH)))
      .then(pages => pages.flat().map(r => ({ name: r.name, desc: r.description || '', lang: r.language || '', stars: r.stargazers_count | 0, pushed: r.pushed_at, fork: !!r.fork, url: r.html_url }))),
    // token stays off this third-party host
    get('https://github-contributions-api.jogruber.de/v4/Vatsa10?y=last', { 'User-Agent': GH['User-Agent'] })
      .then(j => (j.contributions || []).map(d => ({ date: d.date, count: d.count | 0 })))
  ]);
  const body = {
    repos: repos.status === 'fulfilled' && repos.value.length ? repos.value : null,
    days: days.status === 'fulfilled' && days.value.length ? days.value : null
  };
  // a failed upstream is cached for 60s only, so a GitHub blip doesn't stick for an hour
  res.setHeader('Cache-Control', body.repos && body.days ? 'public, s-maxage=3600, stale-while-revalidate=86400' : 'public, s-maxage=60');
  res.status(200).json(body);
};
