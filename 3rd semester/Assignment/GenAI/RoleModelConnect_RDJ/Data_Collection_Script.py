"""
Data Collection Script for RoleModelConnect
Phase 1: Web Scraping Pipeline

This script scrapes text content from specified URLs and saves raw text files.
Follows web scraping ethics: checks robots.txt, respects crawl delays, uses only public sources.

Usage: python Data_Collection_Script.py
       (Follow the prompts to enter role model name and URLs)
"""

import os
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
from urllib.robotparser import RobotFileParser
import time
from datetime import datetime

# Configuration
FOLDER_NAME = "Raw_Data"
DEFAULT_DELAY = 2  # Default delay between requests (seconds)
USER_AGENT = 'RoleModelConnect/1.0 (Educational Project; respectful scraping)'

# List of reputable/allowed source domains (can be extended)
REPUTABLE_SOURCES = [
    'wikipedia.org',
    'britannica.com',
    'bbc.com',
    'bbc.co.uk',
    'theguardian.com',
    'nytimes.com',
    'washingtonpost.com',
    'forbes.com',
    'time.com',
    'reuters.com',
    'apnews.com',
    'biography.com',
    'imdb.com',
    'rollingstone.com',
    'variety.com',
    'hollywoodreporter.com',
    'people.com',
    'vanityfair.com',
    'esquire.com',
    'gq.com',
    'dreamliferecovery.com',
    'healthline.com',
    'webmd.com',
]

def create_output_folder():
    """Create Raw_Data folder if it doesn't exist"""
    if not os.path.exists(FOLDER_NAME):
        os.makedirs(FOLDER_NAME)
        print(f"✓ Created folder: {FOLDER_NAME}/")
    else:
        print(f"✓ Folder already exists: {FOLDER_NAME}/")

def is_reputable_source(url):
    """Check if URL is from a reputable source"""
    parsed = urlparse(url)
    domain = parsed.netloc.lower()
    
    for source in REPUTABLE_SOURCES:
        if source in domain:
            return True
    return False

def check_robots_txt(url):
    """
    Check robots.txt to see if scraping is allowed.
    Returns (is_allowed, crawl_delay)
    """
    try:
        parsed = urlparse(url)
        robots_url = f"{parsed.scheme}://{parsed.netloc}/robots.txt"
        
        rp = RobotFileParser()
        rp.set_url(robots_url)
        rp.read()
        
        # Check if our user agent is allowed to fetch the URL
        is_allowed = rp.can_fetch(USER_AGENT, url)
        
        # Get crawl delay if specified
        crawl_delay = rp.crawl_delay(USER_AGENT)
        if crawl_delay is None:
            crawl_delay = DEFAULT_DELAY
        
        return is_allowed, crawl_delay
    except Exception as e:
        # If we can't read robots.txt, be cautious but proceed with default delay
        print(f"   ⚠ Could not read robots.txt: {str(e)}")
        return True, DEFAULT_DELAY

def clean_text(text):
    """Clean and normalize extracted text"""
    # Remove extra whitespace
    text = ' '.join(text.split())
    return text

def scrape_url(url, source_name):
    """Scrape text content from a URL with ethical checks"""
    try:
        print(f"\n📥 Scraping: {source_name}")
        print(f"   URL: {url}")
        
        # Check if source is reputable
        if not is_reputable_source(url):
            print(f"   ⚠ Warning: {url} is not in the list of reputable sources.")
            print(f"   Proceeding anyway, but verify the source quality manually.")
        
        # Check robots.txt
        print(f"   Checking robots.txt...")
        is_allowed, crawl_delay = check_robots_txt(url)
        
        if not is_allowed:
            print(f"   ❌ Scraping not allowed by robots.txt. Skipping this URL.")
            return None
        
        print(f"   ✓ Robots.txt allows scraping (delay: {crawl_delay}s)")
        
        headers = {
            'User-Agent': USER_AGENT
        }
        
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        # Remove script and style elements
        for script in soup(['script', 'style']):
            script.decompose()
        
        # Extract text
        text = soup.get_text()
        text = clean_text(text)
        
        return text, crawl_delay
    
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Error: {str(e)}")
        return None, DEFAULT_DELAY
    except Exception as e:
        print(f"   ❌ Unexpected error: {str(e)}")
        return None, DEFAULT_DELAY

def save_raw_text(text, source_name, role_model_name):
    """Save scraped Sustained recovery, career renaissance, and becoming an advocate for second chancestext to file"""
    if text is None:
        return False
    
    filename = f"{FOLDER_NAME}/{role_model_name.replace(' ', '')}_{source_name}.txt"
    
    try:
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(f"Source: {source_name}\n")
            f.write(f"Role Model: {role_model_name}\n")
            f.write(f"Scraped Date: {datetime.now().isoformat()}\n")
            f.write("=" * 80 + "\n\n")
            f.write(text)
        
        file_size = os.path.getsize(filename)
        print(f"   ✓ Saved: {filename} ({file_size} bytes)")
        return True
    except Exception as e:
        print(f"   ❌ Failed to save: {str(e)}")
        return False

def run_pipeline(role_model_name, seed_urls):
    """Run the complete Phase 1 pipeline"""
    print("=" * 80)
    print("RoleModelConnect - Phase 1: Data Collection Pipeline")
    print("=" * 80)
    print(f"Role Model: {role_model_name}")
    print(f"Total URLs to scrape: {len(seed_urls)}")
    print("=" * 80)
    
    create_output_folder()
    
    successful_scrapes = 0
    
    for source_name, url in seed_urls.items():
        result = scrape_url(url, source_name)
        if result is not None:
            text, crawl_delay = result
            if save_raw_text(text, source_name, role_model_name):
                successful_scrapes += 1
            # Respect the crawl delay from robots.txt
            print(f"   ⏳ Waiting {crawl_delay}s before next request...")
            time.sleep(crawl_delay)
        else:
            time.sleep(DEFAULT_DELAY)  # Default delay even on failure
    
    print("\n" + "=" * 80)
    print(f"Phase 1 Complete: {successful_scrapes}/{len(seed_urls)} sources successfully scraped")
    print(f"Raw data saved to: {FOLDER_NAME}/")
    print("=" * 80)
    
    return successful_scrapes == len(seed_urls)

def get_user_input():
    """Get role model name and URLs from user input"""
    print("=" * 80)
    print("RoleModelConnect - Data Collection Script")
    print("=" * 80)
    print()
    
    # Get role model name
    role_model_name = input("Enter the role model's name: ").strip()
    if not role_model_name:
        print("❌ Error: Name cannot be empty.")
        return None, None
    
    print()
    print("Enter URLs to scrape (format: SourceName:URL)")
    print("Type 'done' when finished adding URLs.")
    print()
    
    urls = {}
    while True:
        url_input = input("Enter URL (or 'done'): ").strip()
        
        if url_input.lower() == 'done':
            break
        
        if not url_input:
            continue
        
        # Parse the URL input
        idx = url_input.find('http')
        if idx != -1 and idx > 0:
            source_name = url_input[:idx].rstrip(':').strip()
            url = url_input[idx:].strip()
            if source_name and url:
                urls[source_name] = url
                print(f"   ✓ Added: {source_name}")
            else:
                print("   ❌ Invalid format. Use: SourceName:URL")
        else:
            print("   ❌ Invalid format. Use: SourceName:URL (e.g., Wikipedia:https://...)")
    
    return role_model_name, urls

if __name__ == "__main__":
    role_model_name, seed_urls = get_user_input()
    
    if not role_model_name or not seed_urls:
        print("❌ Error: Please provide a valid name and at least one URL.")
        exit(1)
    
    print(f"\nCollecting data for: {role_model_name}")
    print(f"URLs to scrape: {len(seed_urls)}")
    for name, url in seed_urls.items():
        print(f"  - {name}: {url}")
    print()
    
    run_pipeline(role_model_name, seed_urls)
