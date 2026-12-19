"""
Data Curation Script for RoleModelConnect
Phase 2: Helper script to create structured JSON entries from raw text

This script guides manual curation of raw text into structured JSON format.
Usage: python data_curation_helper.py
"""

import os
import json
from pathlib import Path

# Configuration
GENERATED_FOLDER = "Generated_JSON_Entries"
RAW_DATA_FOLDER = "Raw_Data"

# Define allowed mental health themes
MENTAL_HEALTH_THEMES = [
    "anxiety", "depression", "stress_management", "burnout", "grief",
    "addiction_recovery", "imposter_syndrome", "self_esteem",
    "relationship_challenges", "public_pressure"
]

def create_output_folder():
    """Create Generated_JSON_Entries folder if it doesn't exist"""
    if not os.path.exists(GENERATED_FOLDER):
        os.makedirs(GENERATED_FOLDER)
        print(f"✓ Created folder: {GENERATED_FOLDER}/")

def list_raw_files():
    """List available raw text files"""
    files = list(Path(RAW_DATA_FOLDER).glob("*.txt"))
    return sorted(files)

def read_raw_text(file_path):
    """Read raw text file"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

def validate_themes(themes):
    """Validate selected themes"""
    if not isinstance(themes, list):
        return False, "Themes must be a list"
    if len(themes) < 2 or len(themes) > 4:
        return False, f"Must select 2-4 themes, you selected {len(themes)}"
    
    invalid_themes = [t for t in themes if t not in MENTAL_HEALTH_THEMES]
    if invalid_themes:
        return False, f"Invalid theme(s): {invalid_themes}"
    
    return True, None

def normalize_themes(themes_input):
    """Normalize theme input - convert hyphens to underscores, lowercase"""
    themes = [t.strip().lower().replace("-", "_") for t in themes_input.split(",")]
    return themes

def create_json_entry(data):
    """Create and save a JSON entry"""
    # Validate required fields
    required_fields = [
        "Role_Model_Name", "Role_Model_Context", "Situation_Faced",
        "Challenge_Narrative", "Mental_Health_Themes", "Coping_Strategies_Used",
        "Key_Action_Taken", "Key_Quote_or_Insight", "Summary_Psychological",
        "Outcome_Resolution", "Source_Reference"
    ]
    
    for field in required_fields:
        if field not in data or not data[field]:
            print(f"❌ Missing field: {field}")
            return False
    
    is_valid, error_msg = validate_themes(data["Mental_Health_Themes"])
    if not is_valid:
        print(f"❌ {error_msg}")
        print(f"   Valid themes: {MENTAL_HEALTH_THEMES}")
        return False
    
    return True

def save_json_entry(data, role_model_name, story_number, roll_number):
    """Save JSON entry to file"""
    if not create_json_entry(data):
        return False
    
    # Format filename
    filename = f"{GENERATED_FOLDER}/{role_model_name.replace(' ', '')}_{story_number}_{roll_number}.json"
    
    try:
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print(f"✓ Saved: {filename}")
        return True
    except Exception as e:
        print(f"❌ Error saving file: {str(e)}")
        return False

def interactive_curation():
    """Interactive curation workflow"""
    print("=" * 80)
    print("RoleModelConnect - Phase 2: Data Curation Helper")
    print("=" * 80)
    
    create_output_folder()
    
    raw_files = list_raw_files()
    if not raw_files:
        print("❌ No raw data files found in Raw_Data folder")
        return
    
    print("\nAvailable raw text files:")
    for idx, file in enumerate(raw_files, 1):
        print(f"{idx}. {file.name}")
    
    while True:
        print("\n" + "=" * 80)
        print("Create a new JSON entry")
        print("=" * 80)
        
        # Basic information
        role_model_name = input("Role Model Name: ").strip()
        role_model_context = input("Role Model Context (1 sentence): ").strip()
        situation_faced = input("Situation Faced: ").strip()
        
        # Narrative
        print("\nChallenge Narrative (2-3 sentences from raw text):")
        challenge_narrative = input("> ").strip()
        
        # Mental health themes
        print(f"\nAvailable themes: {', '.join(MENTAL_HEALTH_THEMES)}")
        themes_input = input("Select 2-4 themes (comma-separated): ").strip()
        mental_health_themes = normalize_themes(themes_input)
        
        # Coping strategies
        print("\nCoping Strategies Used (comma-separated):")
        coping_input = input("> ").strip()
        coping_strategies = [s.strip() for s in coping_input.split(",")]
        
        # Key details
        key_action = input("\nKey Action Taken: ").strip()
        
        print("\nKey Quote or Insight (must be from raw text):")
        key_quote = input("> ").strip()
        
        print("\nSummary Psychological (2-3 sentences):")
        summary_psych = input("> ").strip()
        
        outcome = input("\nOutcome Resolution: ").strip()
        
        source_file = input("\nSource Reference (e.g., RobertDowneyjr_Biography_Early_Life.txt): ").strip()
        
        story_number = input("Story Number: ").strip()
        roll_number = input("Your Roll Number: ").strip()
        
        # Create JSON object
        json_data = {
            "Role_Model_Name": role_model_name,
            "Role_Model_Context": role_model_context,
            "Situation_Faced": situation_faced,
            "Challenge_Narrative": challenge_narrative,
            "Mental_Health_Themes": mental_health_themes,
            "Coping_Strategies_Used": coping_strategies,
            "Key_Action_Taken": key_action,
            "Key_Quote_or_Insight": key_quote,
            "Summary_Psychological": summary_psych,
            "Outcome_Resolution": outcome,
            "Source_Reference": source_file
        }
        
        # Display for confirmation
        print("\n" + "=" * 80)
        print("JSON Entry Preview:")
        print("=" * 80)
        print(json.dumps(json_data, indent=2, ensure_ascii=False))
        
        confirm = input("\nSave this entry? (yes/no): ").strip().lower()
        if confirm == 'yes':
            if save_json_entry(json_data, role_model_name, story_number, roll_number):
                print("✓ Entry saved successfully!")
        
        continue_curation = input("\nCreate another entry? (yes/no): ").strip().lower()
        if continue_curation != 'yes':
            break
    
    print("\n" + "=" * 80)
    print("Phase 2 Curation Complete!")
    print(f"JSON entries saved to: {GENERATED_FOLDER}/")
    print("=" * 80)

if __name__ == "__main__":
    interactive_curation()
