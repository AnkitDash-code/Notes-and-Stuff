# RoleModelConnect - Data Pipeline

## 📋 Project Overview

A complete 2-stage data pipeline for the **RoleModelConnect** project. This project builds a knowledge base of inspirational stories documenting how public figures navigate significant mental, emotional, and ethical challenges.

### Project Structure

```
RoleModelConnect_RDJ/
├── Data_Collection_Script.py          # Phase 1: Web scraping script
├── Data_Curation_Helper.py            # Phase 2: Interactive curation tool
├── README.md                          # This file
├── requirements.txt                   # Python dependencies
├── SETUP_GUIDE.md                     # Setup instructions
├── Raw_Data/                          # Phase 1 Output: Raw scraped text files
│   └── [RoleModelName]_[SourceName].txt
├── Generated_JSON_Entries/            # Phase 2 Output: Structured JSON files
│   └── [RoleModelName]_[StoryNumber]_[RollNumber].json
└── Sample_JSON_Output/                # Example JSON entries
    ├── RobertDowneyJr_Story_1.json
    ├── RobertDowneyJr_Story_2.json
    └── RobertDowneyJr_Story_3.json
```

---

## 🔄 How the 2-Stage Pipeline Works

### Phase 1: Data Collection (Web Scraping)

The `Data_Collection_Script.py` automates the extraction of raw text from high-quality sources with **full web scraping ethics compliance**.

**What it does:**

1. **Accepts interactive input** for role model name and URLs
2. **Checks robots.txt** before scraping each URL
3. **Validates reputable sources** (major news, magazines, encyclopedias)
4. Scrapes full text content using `BeautifulSoup`
5. Cleans and normalizes text
6. **Respects crawl delays** from robots.txt
7. Saves raw, unstructured text to `/Raw_Data/` folder

**Web Scraping Ethics Features:**

- ✅ **robots.txt compliance** - Checks if scraping is allowed before each request
- ✅ **Crawl delay respect** - Uses delay specified in robots.txt (default: 2 seconds)
- ✅ **Reputable source validation** - Warns if URL is not from trusted sources
- ✅ **Polite User-Agent** - Identifies as educational project
- ✅ **No server overloading** - Always waits between requests

**Reputable Sources Supported:**

- Wikipedia, Britannica, BBC, The Guardian, NYTimes
- Forbes, Time, Reuters, AP News, Biography.com
- IMDb, Rolling Stone, Variety, Hollywood Reporter
- People, Vanity Fair, Esquire, GQ
- Healthline, WebMD, and more

### Phase 2: Data Curation (Manual/Semi-Automatic)

The `Data_Curation_Helper.py` provides an interactive workflow for creating structured JSON entries:

**What it does:**

1. Reads raw text files from `/Raw_Data/`
2. Guides manual identification of distinct challenges/stories
3. Prompts for structured JSON field completion
4. Validates data against required schema
5. Saves curated JSON to `/Generated_JSON_Entries/`

---

## 🚀 How to Run

### Prerequisites

```bash
pip install -r requirements.txt
```

Or install manually:

```bash
pip install requests beautifulsoup4
```

### Step 1: Run Phase 1 (Data Collection)

```bash
python Data_Collection_Script.py
```

The script will interactively prompt you for:

1. **Role model's name** (e.g., "Robert Downey Jr")
2. **URLs to scrape** in format `SourceName:URL`
3. Type `done` when finished adding URLs

**Example Session:**

```
================================================================================
RoleModelConnect - Data Collection Script
================================================================================

Enter the role model's name: Robert Downey Jr

Enter URLs to scrape (format: SourceName:URL)
Type 'done' when finished adding URLs.

Enter URL (or 'done'): Biography_Early_Life:https://www.britannica.com/biography/Robert-Downey-Jr
   ✓ Added: Biography_Early_Life
Enter URL (or 'done'): Addiction_Recovery_Story:https://dreamliferecovery.com/robert-downey-jr-s-heroic-recovery-from-addict-to-iron-man/
   ✓ Added: Addiction_Recovery_Story
Enter URL (or 'done'): Wikipedia_Profile:https://en.wikipedia.org/wiki/Robert_Downey_Jr.
   ✓ Added: Wikipedia_Profile
Enter URL (or 'done'): done

Collecting data for: Robert Downey Jr
URLs to scrape: 3
  - Biography_Early_Life: https://www.britannica.com/biography/Robert-Downey-Jr
  - Addiction_Recovery_Story: https://dreamliferecovery.com/robert-downey-jr-s-heroic-recovery-from-addict-to-iron-man/
  - Wikipedia_Profile: https://en.wikipedia.org/wiki/Robert_Downey_Jr.

================================================================================
RoleModelConnect - Phase 1: Data Collection Pipeline
================================================================================
Role Model: Robert Downey Jr
Total URLs to scrape: 3
================================================================================
✓ Created folder: Raw_Data/

📥 Scraping: Biography_Early_Life
   URL: https://www.britannica.com/biography/Robert-Downey-Jr
   Checking robots.txt...
   ✓ Robots.txt allows scraping (delay: 2s)
   ✓ Saved: Raw_Data/RobertDowneyJr_Biography_Early_Life.txt (45234 bytes)
   ⏳ Waiting 2s before next request...

📥 Scraping: Addiction_Recovery_Story
   URL: https://dreamliferecovery.com/robert-downey-jr-s-heroic-recovery-from-addict-to-iron-man/
   Checking robots.txt...
   ✓ Robots.txt allows scraping (delay: 2s)
   ✓ Saved: Raw_Data/RobertDowneyJr_Addiction_Recovery_Story.txt (12456 bytes)
   ⏳ Waiting 2s before next request...

📥 Scraping: Wikipedia_Profile
   URL: https://en.wikipedia.org/wiki/Robert_Downey_Jr.
   Checking robots.txt...
   ✓ Robots.txt allows scraping (delay: 2s)
   ✓ Saved: Raw_Data/RobertDowneyJr_Wikipedia_Profile.txt (98765 bytes)
   ⏳ Waiting 2s before next request...

================================================================================
Phase 1 Complete: 3/3 sources successfully scraped
Raw data saved to: Raw_Data/
================================================================================
```

### Recommended URLs for Robert Downey Jr

| Source Name              | URL                                                                                       | Type             |
| ------------------------ | ----------------------------------------------------------------------------------------- | ---------------- |
| Biography_Early_Life     | https://www.britannica.com/biography/Robert-Downey-Jr                                     | Biographical     |
| Addiction_Recovery_Story | https://dreamliferecovery.com/robert-downey-jr-s-heroic-recovery-from-addict-to-iron-man/ | Recovery Profile |
| Wikipedia_Profile        | https://en.wikipedia.org/wiki/Robert_Downey_Jr.                                           | Reference        |

### Step 2: Run Phase 2 (Data Curation)

```bash
python Data_Curation_Helper.py
```

**Interactive prompts:**

1. Select raw text file to curate from
2. Enter Role Model details
3. Identify specific challenge/story
4. Select 2-4 mental health themes
5. Add coping strategies (derived from raw text)
6. Record key quote (must exist in raw text)
7. Provide psychological summary
8. Confirm and save JSON

---

## 📊 JSON Schema

Each curated entry follows this structure:

```json
{
  "Role_Model_Name": "Robert Downey Jr",
  "Role_Model_Context": "American actor and producer known for Iron Man and personal recovery",
  "Situation_Faced": "Addiction struggles and legal issues in 1990s",
  "Challenge_Narrative": "After years of substance abuse and run-ins with the law, RDJ faced a turning point that forced him to confront his demons.",
  "Mental_Health_Themes": ["addiction_recovery", "depression", "self_esteem"],
  "Coping_Strategies_Used": [
    "therapy",
    "meditation",
    "family support",
    "professional help"
  ],
  "Key_Action_Taken": "Sought comprehensive rehabilitation and committed to sobriety",
  "Key_Quote_or_Insight": "Put yourself in a position to be helped. That's really the issue.",
  "Summary_Psychological": "RDJ's journey demonstrates that acknowledging vulnerability and accepting help are signs of strength, not weakness.",
  "Outcome_Resolution": "Sustained recovery, career renaissance, and becoming an advocate for second chances",
  "Source_Reference": "RobertDowneyJr_Biography_Early_Life.txt"
}
```

### Mental Health Themes (Choose 2-4 per entry)

- anxiety
- depression
- stress_management
- burnout
- grief
- addiction_recovery
- imposter_syndrome
- self_esteem
- relationship_challenges
- public_pressure

---

## ⚠️ Web Scraping Ethics Compliance

This script follows all web scraping best practices as required:

### 1. robots.txt Checking

```python
def check_robots_txt(url):
    """Check robots.txt to see if scraping is allowed."""
    rp = RobotFileParser()
    rp.set_url(robots_url)
    rp.read()
    is_allowed = rp.can_fetch(USER_AGENT, url)
    crawl_delay = rp.crawl_delay(USER_AGENT)
    return is_allowed, crawl_delay
```

### 2. Server Load Prevention

- Respects `crawl-delay` from robots.txt
- Default 2-second delay between all requests
- Never makes parallel requests to same server

### 3. High-Quality Public Sources Only

- Validates URLs against list of reputable sources
- Warns user if source is not recognized
- Supports major news, magazines, and encyclopedias

---

## 📂 File Naming Conventions

### Raw Data Files

```
[RoleModelName]_[SourceName].txt
```

Example: `RobertDowneyJr_Biography_Early_Life.txt`

### Generated JSON Files

```
[RoleModelName]_[StoryNumber]_[RollNumber].json
```

Example: `RobertDowneyJr_1_12345.json`

---

## 🔧 Troubleshooting

### Script errors when running Phase 1?

1. Check internet connection
2. Verify URLs are still active
3. If getting 403 errors, the site may block scraping
4. Check if robots.txt allows scraping

### robots.txt blocking scraping?

If you see `❌ Scraping not allowed by robots.txt`, try:

1. Use a different source URL
2. Check the site's robots.txt manually
3. Use only sites that allow educational scraping

### JSON validation failing?

1. Ensure 2-4 themes selected (not 1, not 5+)
2. Check all 11 required fields are filled
3. Verify quote exists in source raw text

---

## 📋 Deliverables Checklist

- [x] Phase 1 Scraping Script (`Data_Collection_Script.py`)
- [x] Phase 2 Curation Helper (`Data_Curation_Helper.py`)
- [x] robots.txt compliance
- [x] Reputable source validation
- [x] Interactive input for role model name and URLs
- [x] Raw Data Folder (`/Raw_Data/`)
- [x] Generated JSON Entries (`/Generated_JSON_Entries/`)
- [x] Sample JSON Output (`/Sample_JSON_Output/`)
- [x] README Documentation
- [x] Requirements file

---

## 📖 Dependencies

### Libraries Used

- `requests` - HTTP library for fetching web pages
- `beautifulsoup4` - HTML/XML parsing
- `urllib.robotparser` - robots.txt parsing (built-in)
- `json` - Built-in Python JSON handling
- `os` - Operating system operations

### Install Requirements

```bash
pip install -r requirements.txt
```

---

**Last Updated:** November 28, 2025  
**Version:** 2.0  
**Status:** Ready for execution
