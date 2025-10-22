const rules = require('./seoRules.json');

/**
 * Validate URL format
 */
function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

/**
 * Validate SEO data against rules and calculate score
 */
function validateSEO(seoData) {
  let totalScore = 100;
  const issues = [];
  const tagStatuses = {};

  // Validate Title
  const titleIssues = [];
  if (!seoData.title || seoData.title.trim() === '') {
    titleIssues.push({
      type: 'error',
      message: 'Title tag is missing or empty'
    });
    totalScore -= 20;
  } else {
    const titleLength = seoData.title.length;
    if (titleLength < 30 || titleLength > 60) {
      titleIssues.push({
        type: 'warning',
        message: `Title length is ${titleLength} characters. Optimal range is 30-60 characters.`
      });
      totalScore -= 5;
    }
  }
  tagStatuses.title = {
    status: titleIssues.length === 0 ? 'valid' : titleIssues.some(i => i.type === 'error') ? 'error' : 'warning',
    value: seoData.title,
    issues: titleIssues
  };

  // Validate Description
  const descIssues = [];
  if (!seoData.description || seoData.description.trim() === '') {
    descIssues.push({
      type: 'error',
      message: 'Meta description is missing or empty'
    });
    totalScore -= 20;
  } else {
    const descLength = seoData.description.length;
    if (descLength < 120 || descLength > 160) {
      descIssues.push({
        type: 'warning',
        message: `Description length is ${descLength} characters. Optimal range is 120-160 characters.`
      });
      totalScore -= 5;
    }
  }
  tagStatuses.description = {
    status: descIssues.length === 0 ? 'valid' : descIssues.some(i => i.type === 'error') ? 'error' : 'warning',
    value: seoData.description,
    issues: descIssues
  };

  // Validate Canonical
  const canonicalIssues = [];
  if (!seoData.canonical || seoData.canonical.trim() === '') {
    canonicalIssues.push({
      type: 'warning',
      message: 'Canonical URL is missing'
    });
    totalScore -= 10;
  } else if (!isValidUrl(seoData.canonical)) {
    canonicalIssues.push({
      type: 'error',
      message: 'Canonical URL is not a valid URL'
    });
    totalScore -= 8;
  }
  tagStatuses.canonical = {
    status: canonicalIssues.length === 0 ? 'valid' : canonicalIssues.some(i => i.type === 'error') ? 'error' : 'warning',
    value: seoData.canonical,
    issues: canonicalIssues
  };

  // Validate Robots
  const robotsIssues = [];
  if (!seoData.robots || seoData.robots.trim() === '') {
    robotsIssues.push({
      type: 'warning',
      message: 'Robots meta tag is missing (defaults to index, follow)'
    });
    totalScore -= 5;
  } else {
    const robotsLower = seoData.robots.toLowerCase();
    if (robotsLower.includes('noindex')) {
      robotsIssues.push({
        type: 'error',
        message: 'Page is set to noindex - it won\'t appear in search results'
      });
      totalScore -= 15;
    }
    if (robotsLower.includes('nofollow')) {
      robotsIssues.push({
        type: 'warning',
        message: 'Page is set to nofollow - search engines won\'t follow links'
      });
      totalScore -= 5;
    }
  }
  tagStatuses.robots = {
    status: robotsIssues.length === 0 ? 'valid' : robotsIssues.some(i => i.type === 'error') ? 'error' : 'warning',
    value: seoData.robots || 'index, follow (default)',
    issues: robotsIssues
  };

  // Validate Open Graph
  const ogIssues = [];
  if (!seoData.openGraph.title) {
    ogIssues.push({ type: 'warning', message: 'og:title is missing' });
    totalScore -= 5;
  }
  if (!seoData.openGraph.description) {
    ogIssues.push({ type: 'warning', message: 'og:description is missing' });
    totalScore -= 5;
  }
  if (!seoData.openGraph.image) {
    ogIssues.push({ type: 'warning', message: 'og:image is missing' });
    totalScore -= 7;
  }
  if (!seoData.openGraph.url) {
    ogIssues.push({ type: 'warning', message: 'og:url is missing' });
    totalScore -= 3;
  }
  tagStatuses.openGraph = {
    status: ogIssues.length === 0 ? 'valid' : 'warning',
    value: seoData.openGraph,
    issues: ogIssues
  };

  // Validate Twitter Card
  const twitterIssues = [];
  if (!seoData.twitterCard.card) {
    twitterIssues.push({ type: 'warning', message: 'twitter:card is missing' });
    totalScore -= 5;
  }
  if (!seoData.twitterCard.title) {
    twitterIssues.push({ type: 'warning', message: 'twitter:title is missing' });
    totalScore -= 3;
  }
  if (!seoData.twitterCard.description) {
    twitterIssues.push({ type: 'warning', message: 'twitter:description is missing' });
    totalScore -= 3;
  }
  if (!seoData.twitterCard.image) {
    twitterIssues.push({ type: 'warning', message: 'twitter:image is missing' });
    totalScore -= 4;
  }
  tagStatuses.twitterCard = {
    status: twitterIssues.length === 0 ? 'valid' : 'warning',
    value: seoData.twitterCard,
    issues: twitterIssues
  };

  // Ensure score doesn't go below 0
  totalScore = Math.max(0, totalScore);

  return {
    score: totalScore,
    tagStatuses,
    seoData
  };
}

module.exports = { validateSEO };
