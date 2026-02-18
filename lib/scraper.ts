import axios from 'axios';
import * as cheerio from 'cheerio';

export async function scrapeWebsite(url: string): Promise<string> {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);
    
    // Remove scripts, styles, nav, footer for cleaner text
    $('script, style, nav, footer').remove();
    
    // Get text from main content areas
    const text = $('body').find('h1, h2, h3, h4, h5, h6, p, li').map((_, el) => $(el).text()).get().join(' ');
    
    // Limit text length to avoid token overload
    return text.substring(0, 15000).trim();
  } catch (error) {
    console.error('Scraping failed:', error);
    throw new Error(`Could not fetch data from ${url}`);
  }
}
