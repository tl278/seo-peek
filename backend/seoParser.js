const cheerio = require('cheerio');

/**
 * Extract all SEO-relevant meta tags from HTML
 */
function parseSEO(html) {
  const $ = cheerio.load(html);

  // Extract basic meta tags
  const title = $('title').text() || '';
  const description = $('meta[name="description"]').attr('content') || '';
  const canonical = $('link[rel="canonical"]').attr('href') || '';
  const robots = $('meta[name="robots"]').attr('content') || '';

  // Extract Open Graph tags
  const openGraph = {
    title: $('meta[property="og:title"]').attr('content') || '',
    description: $('meta[property="og:description"]').attr('content') || '',
    image: $('meta[property="og:image"]').attr('content') || '',
    url: $('meta[property="og:url"]').attr('content') || '',
    type: $('meta[property="og:type"]').attr('content') || '',
    siteName: $('meta[property="og:site_name"]').attr('content') || ''
  };

  // Extract Twitter Card tags
  const twitterCard = {
    card: $('meta[name="twitter:card"]').attr('content') || '',
    title: $('meta[name="twitter:title"]').attr('content') || '',
    description: $('meta[name="twitter:description"]').attr('content') || '',
    image: $('meta[name="twitter:image"]').attr('content') || '',
    site: $('meta[name="twitter:site"]').attr('content') || '',
    creator: $('meta[name="twitter:creator"]').attr('content') || ''
  };

  // Extract additional useful tags
  const viewport = $('meta[name="viewport"]').attr('content') || '';
  const charset = $('meta[charset]').attr('charset') || '';
  const lang = $('html').attr('lang') || '';

  // Extract all h1 tags
  const h1Tags = [];
  $('h1').each((i, elem) => {
    h1Tags.push($(elem).text().trim());
  });

  return {
    title,
    description,
    canonical,
    robots,
    openGraph,
    twitterCard,
    viewport,
    charset,
    lang,
    h1Tags
  };
}

module.exports = { parseSEO };
