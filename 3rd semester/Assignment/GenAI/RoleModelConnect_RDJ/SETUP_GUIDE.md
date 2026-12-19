# RoleModelConnect - Robert Downey Jr Pipeline
# Complete Setup & Execution Guide

## 📦 What's Included

```
RoleModelConnect_RDJ/
├── Data_Collection_Script.py              # Phase 1: Web scraper
├── Data_Curation_Helper.py                # Phase 2: Interactive curator
├── README.md                              # Full documentation
├── SETUP_GUIDE.txt                        # This file
├── Sample_JSON_Output/                    # Reference JSON examples
│   ├── RobertDowneyJr_1_12345.json
│   ├── RobertDowneyJr_2_12345.json
│   └── RobertDowneyJr_3_12345.json
├── Raw_Data/                              # (Auto-created) Phase 1 output
└── Generated_JSON_Entries/                # (Auto-created) Phase 2 output
```

---

## ⚙️ SETUP INSTRUCTIONS

### Step 1: Install Python Dependencies

```bash
# Using pip
pip install requests beautifulsoup4

# Or using requirements.txt (if provided)
pip install -r requirements.txt
```

**Verify installation:**
```bash
python -c "import requests; import bs4; print('✓ All dependencies installed')"
```

### Step 2: Verify Project Structure

```bash
# Create project directory
mkdir RoleModelConnect_RDJ
cd RoleModelConnect_RDJ

# Copy all files into this directory
# - Data_Collection_Script.py
# - Data_Curation_Helper.py
# - README.md
# - SETUP_GUIDE.txt
```

---

## 🚀 EXECUTION FLOW

### Phase 1: Web Scraping (Automated)

**Command:**
```bash
python Data_Collection_Script.py
```

**What happens:**
1. Creates `/Raw_Data/` folder
2. Scrapes 5 predefined URLs for Robert Downey Jr
3. Saves raw text files with metadata
4. Displays progress and any errors

**Expected output files:**
```
Raw_Data/
├── RobertDowneyJr_Biography_Early_Life.txt
├── RobertDowneyJr_Vanity_Fair_Recovery.txt
├── RobertDowneyJr_GQ_Interview.txt
├── RobertDowneyJr_TimeOut_Mental_Health.txt
└── RobertDowneyJr_Variety_Profile.txt
```

**Estimated time:** 15-30 seconds (with respectful 2-second delays)

**Troubleshooting Phase 1:**
- If scraping fails: Check internet connection
- If file size is 0: URL might be blocked or changed
- If encoding issues: Verify UTF-8 support on your system

---

### Phase 2: Data Curation (Interactive)

**Command:**
```bash
python Data_Curation_Helper.py
```

**What happens:**
1. Displays list of raw text files
2. Prompts for interactive JSON creation
3. Validates all inputs
4. Saves JSON to `/Generated_JSON_Entries/`

**Interactive workflow example:**

```
================================================================================
RoleModelConnect - Phase 2: Data Curation Helper
================================================================================
✓ Created folder: Generated_JSON_Entries/

Available raw text files:
1. RobertDowneyJr_Biography_Early_Life.txt
2. RobertDowneyJr_Vanity_Fair_Recovery.txt
3. RobertDowneyJr_GQ_Interview.txt
4. RobertDowneyJr_TimeOut_Mental_Health.txt
5. RobertDowneyJr_Variety_Profile.txt

================================================================================
Create a new JSON entry
================================================================================
Role Model Name: Robert Downey Jr
Role Model Context (1 sentence): American actor known for Marvel roles and recovery
Situation Faced: Addiction and career struggles in 1990s
...
[More prompts...]
...
JSON Entry Preview:
{
  "Role_Model_Name": "Robert Downey Jr",
  ...
}

Save this entry? (yes/no): yes
✓ Entry saved successfully!

Create another entry? (yes/no): yes
```

**Expected output files:**
```
Generated_JSON_Entries/
├── RobertDowneyJr_1_YourRollNumber.json
├── RobertDowneyJr_2_YourRollNumber.json
└── RobertDowneyJr_3_YourRollNumber.json
```

**Estimated time per entry:** 5-10 minutes

**Tips for Phase 2:**
- Have raw text files open in separate window
- Copy quotes directly from raw text to ensure accuracy
- Choose themes carefully (2-4 only)
- Review before saving

---

## 📋 QUICK REFERENCE: JSON Fields

When prompted in Phase 2, here's what each field requires:

| Field | Format | Example |
|-------|--------|---------|
| Role Model Name | Full name | Robert Downey Jr |
| Role Model Context | 1 sentence | American actor known for Marvel films and recovery |
| Situation Faced | Brief phrase | Addiction and career devastation |
| Challenge Narrative | 2-3 sentences | Summary of the challenge (from raw text) |
| Mental Health Themes | 2-4 from list | addiction_recovery, depression, self_esteem |
| Coping Strategies | List (comma-sep) | therapy, family support, meditation |
| Key Action Taken | 1 sentence | Entered rehabilitation program |
| Key Quote | Direct quote | "Put yourself in a position to be helped..." |
| Summary Psychological | 2-3 sentences | Psychological lesson learned |
| Outcome Resolution | 1-2 sentences | Final outcome and resolution |
| Source Reference | Filename | RobertDowneyJr_Biography_Early_Life.txt |

**Mental Health Theme Options:**
```
anxiety, depression, stress_management, burnout, grief,
addiction_recovery, imposter_syndrome, self_esteem,
relationship_challenges, public_pressure
```

---

## 🔍 VALIDATION CHECKLIST

Before submitting final JSON entries:

- [ ] All 11 required fields filled
- [ ] Mental health themes: exactly 2-4 selected
- [ ] Key quote: word-for-word from raw text file
- [ ] Challenge narrative: factually accurate from source
- [ ] Source reference: file exists in /Raw_Data/
- [ ] JSON format: valid JSON syntax
- [ ] File naming: `RoleName_StoryNum_RollNum.json`
- [ ] Minimum 3 JSON entries created for RDJ
- [ ] All files saved to /Generated_JSON_Entries/

---

## 📂 WORKING WITH RAW DATA

### How to manually verify quotes:

1. Open raw text file in text editor
2. Use Ctrl+F to search for quote keywords
3. Copy exact text as it appears
4. Paste into JSON Key_Quote_or_Insight field

### Raw file structure:
```
Source: Biography_Early_Life
Role Model: Robert Downey Jr
Scraped Date: 2025-11-28T10:45:30.123456
================================================================================

[... actual article text content ...]
```

---

## 🆘 TROUBLESHOOTING

### Problem: "ModuleNotFoundError: No module named 'requests'"
**Solution:** 
```bash
pip install requests beautifulsoup4
```

### Problem: Phase 1 creates files but they're empty or very small
**Solution:**
- The URLs might have changed
- Website might require JavaScript rendering
- Try scraping individual URLs with browser first
- Check if website allows scraping (robots.txt)

### Problem: Phase 2 crashes when saving JSON
**Solution:**
- Ensure `/Generated_JSON_Entries/` folder exists
- Check file permissions
- Verify Roll Number contains only numbers
- Make sure JSON themes are from allowed list

### Problem: "Key quote must exist in raw text"
**Solution:**
- Copy quotes directly from raw text file
- Use Ctrl+F to search and verify
- Don't paraphrase or modify quotes
- Include ellipsis (...) if partial quote

### Problem: Phase 1 takes too long or gets blocked
**Solution:**
- Check internet connection
- Verify URLs are still active
- Some sites may block repeated requests
- Try again in 1-2 minutes

---

## 📊 SAMPLE OUTPUT REFERENCE

Three example JSON entries are provided in `Sample_JSON_Output/`:
- Story 1: Addiction Recovery (depression, addiction_recovery, self_esteem)
- Story 2: Mental Health & Public Pressure (anxiety, public_pressure, imposter_syndrome)
- Story 3: Career Resurrection (self_esteem, imposter_syndrome, public_pressure, stress_management)

**Use these as templates for structure and content quality.**

---

## 📹 VIDEO PROOF REQUIREMENTS

Your video (max 5-7 minutes) should demonstrate:

**Phase 1 Section (2-3 minutes):**
1. Terminal showing Phase 1 script execution
2. Script running through all 5 URL scrapes
3. Show raw text files being created in Real-time
4. Open and display sample raw text file content

**Phase 2 Section (2-3 minutes):**
1. Terminal showing Phase 2 script execution
2. Interactive prompts being filled in
3. Show raw text file being referenced for quotes
4. Display final JSON output being saved
5. Show generated JSON files in folder

**Voiceover commentary:**
- Explain what each phase does
- Point out key validations
- Describe source traceability

---

## 🎯 FINAL CHECKLIST

Before submitting `YourRollNumber.zip`:

- [ ] Phase 1 script runs successfully
- [ ] All 5 raw text files created
- [ ] Phase 2 script runs without errors
- [ ] Minimum 3 JSON entries for Robert Downey Jr
- [ ] All JSON files follow correct naming convention
- [ ] All 11 required fields in each JSON
- [ ] README.md complete with documentation
- [ ] Video proof recorded (5-7 minutes max)
- [ ] All files organized correctly
- [ ] Zip file naming: `YourRollNumber.zip`

---

## 💡 TIPS FOR BEST RESULTS

1. **Choose strong sources:** Focus on interviews and biographical pieces where RDJ discusses challenges directly

2. **Extract accurate quotes:** Copy verbatim from raw text; don't paraphrase

3. **Show traceability:** Make sure every story can be traced back to source document

4. **Validate themes:** Double-check theme selections are from official list (2-4 only)

5. **Create distinct stories:** Each JSON should cover a different challenge/period
   - Story 1: Early addiction (1990s)
   - Story 2: Mental health/anxiety maintenance
   - Story 3: Career recovery/resilience

6. **Be concise:** Narratives should be 2-3 sentences, not paragraphs

7. **Psychological insight:** Focus on the lesson/learning, not just retelling

---

## 📝 NOTES

- **Deadline:** November 30, 2025
- **Submission:** Single `YourRollNumber.zip` file
- **Grading Criteria:**
  - Data engineering & pipeline design (30%)
  - Web scraping implementation (20%)
  - Data curation quality (25%)
  - Documentation & traceability (15%)
  - Video demonstration (10%)

---

**Questions? Refer to README.md for complete project documentation.**

Good luck! 🚀
