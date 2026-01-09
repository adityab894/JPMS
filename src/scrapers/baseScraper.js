const axios = require('axios');
const UserAgent = require('user-agents');

/**
 * Base scraper class with rate limiting and ethical scraping practices
 */
class BaseScraper {
  constructor(config = {}) {
    this.delay = config.delay || parseInt(process.env.SCRAPER_DELAY_MS) || 2000;
    this.timeout = config.timeout || parseInt(process.env.SCRAPER_TIMEOUT_MS) || 10000;
    this.maxRetries = config.maxRetries || 3;
    this.userAgent = new UserAgent();
  }

  /**
   * Sleep for specified milliseconds
   */
  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Fetch HTML content from URL with rate limiting
   */
  async fetchHTML(url, retries = 0) {
    try {
      console.log(`Fetching: ${url}`);

      // Rate limiting - wait before making request
      if (retries === 0) {
        await this.sleep(this.delay);
      }

      const response = await axios.get(url, {
        headers: {
          'User-Agent': this.userAgent.toString(),
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Accept-Encoding': 'gzip, deflate',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1'
        },
        timeout: this.timeout,
        maxRedirects: 5,
      });

      console.log(`✓ Fetched successfully (${response.status})`);
      return response.data;
    } catch (error) {
      console.error(`✗ Error fetching ${url}:`, error.message);

      // Retry logic
      if (retries < this.maxRetries) {
        console.log(`Retrying... (${retries + 1}/${this.maxRetries})`);
        await this.sleep(this.delay * 2); // Longer delay on retry
        return this.fetchHTML(url, retries + 1);
      }

      throw error;
    }
  }

  /**
   * Log scraping activity
   */
  log(message, data = null) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${message}`);
    if (data) {
      console.log(JSON.stringify(data, null, 2));
    }
  }
}

module.exports = BaseScraper;
