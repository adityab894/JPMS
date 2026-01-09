const axios = require('axios');
const UserAgent = require('user-agents');

class BaseScraper {
  constructor(config = {}) {
    this.delay = config.delay || parseInt(process.env.SCRAPER_DELAY_MS) || 2000;
    this.timeout = config.timeout || parseInt(process.env.SCRAPER_TIMEOUT_MS) || 10000;
    this.maxRetries = config.maxRetries || 3;
  }

  async fetchPage(url) {
    const userAgent = new UserAgent();

    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        this.log(`Fetching: ${url} (attempt ${attempt})`);

        const response = await axios.get(url, {
          headers: {
            'User-Agent': userAgent.toString(),
          },
          timeout: this.timeout,
        });

        await this.wait(this.delay);
        return response.data;
      } catch (error) {
        this.log(`Error on attempt ${attempt}: ${error.message}`);

        if (attempt === this.maxRetries) {
          throw new Error(`Failed to fetch ${url} after ${this.maxRetries} attempts`);
        }

        await this.wait(this.delay * attempt);
      }
    }
  }

  wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  log(message) {
    console.log(`[Scraper] ${message}`);
  }
}

module.exports = BaseScraper;
