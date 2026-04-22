import sqlite3
import shutil
import os
from datetime import datetime

# Paths
BASE_DIR = r"c:\Users\Rhydham\Desktop\peronsal projects\vls\leads\kunal_verma"
BRAIN_DIR = os.path.join(r"C:\Users\Rhydham\.gemini\antigravity\brain", "1e168dbd-cc78-40dd-a7ca-35d814014e6d")
PUBLIC_DIR = os.path.join(BASE_DIR, "frontend", "public", "content")
DB_PATH = os.path.join(BASE_DIR, "backend", "sql_app.db")

# Image mappings (Generated -> Target)
image_map = {
    "bollywood_1_dil_se_prism_1776880352162.png": "bollywood_1.png",
    "bollywood_2_action_mast_1776880366988.png": "bollywood_2.png",
    "bollywood_3_ishq_aura_1776880383006.png": "bollywood_3.png",
    "bollywood_4_shaan_e_hindustan_1776880399480.png": "bollywood_4.png",
    "bollywood_5_digital_dhoom_1776880416731.png": "bollywood_5.png",
    "bollywood_6_prism_parivaar_1776880435381.png": "bollywood_6.png",
    "spidey_3_neon_justice_1776880490038.png": "spiderman_3.png",
    "premium_movie_poster_1776879846687.png": "spiderman_1.png", # Reusing
    "prism_vault_banner_1776879823777.png": "spiderman_2.png", # Reusing
}

# Move files
print("Moving files...")
for src_name, dest_name in image_map.items():
    src_path = os.path.join(BRAIN_DIR, src_name)
    dest_path = os.path.join(PUBLIC_DIR, dest_name)
    if os.path.exists(src_path):
        shutil.copy(src_path, dest_path)
        print(f"Copied {src_name} to {dest_name}")
    else:
        print(f"Warning: {src_name} not found in brain.")

# Last Spiderman (Unsplash fallback)
# We'll just define the path in the DB for the 4th Spiderman

# Seed Database
print("\nSeeding Database...")
conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()

# Migration: Ensure video_url column exists
print("Checking for schema updates...")
conn = sqlite3.connect(DB_PATH)
cursor = conn.cursor()
try:
    cursor.execute("ALTER TABLE contents ADD COLUMN video_url TEXT")
    print("Added video_url column to contents table.")
except sqlite3.OperationalError:
    print("video_url column already exists.")

# Clear existing contents
cursor.execute("DELETE FROM contents")

# Sample Video URLs
SAMPLE_VIDEO_1 = "https://www.w3schools.com/html/mov_bbb.mp4"
SAMPLE_VIDEO_2 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
SAMPLE_VIDEO_3 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
SAMPLE_VIDEO_4 = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"

content_data = [
    # Spiderman Series
    ("Spiderman: The Prism Origin", "The journey begins in a cyberpunk Manhattan.", "/content/spiderman_1.png", SAMPLE_VIDEO_1, "Spiderman Series", False, "2.4M"),
    ("Spiderman: Multiverse Prism", "Waves of color collide in this epic sequel.", "/content/spiderman_2.png", SAMPLE_VIDEO_2, "Spiderman Series", True, "1.8M"),
    ("Spiderman: Neon Justice", "Vengeance has a new glow.", "/content/spiderman_3.png", SAMPLE_VIDEO_3, "Spiderman Series", True, "3.1M"),
    ("Spiderman: The Last Prism", "One hero. One final resonance.", "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format", SAMPLE_VIDEO_4, "Spiderman Series", True, "900K"),
    
    # Bollywood Archive
    ("Dil Se Prism", "A heartbeat echoing through the colors of love.", "/content/bollywood_1.png", SAMPLE_VIDEO_1, "Bollywood", False, "5.2M"),
    ("Action Mast", "When the rhythm meets the rage.", "/content/bollywood_2.png", SAMPLE_VIDEO_2, "Bollywood", False, "4.1M"),
    ("Ishq Aura", "A holographic romance across lifetimes.", "/content/bollywood_3.png", SAMPLE_VIDEO_3, "Bollywood", True, "2.9M"),
    ("Shaan-e-Hindustan", "The epic saga of the golden palace.", "/content/bollywood_4.png", SAMPLE_VIDEO_4, "Bollywood", False, "6.5M"),
    ("Digital Dhoom", "Speed has no speed limit.", "/content/bollywood_5.png", SAMPLE_VIDEO_1, "Bollywood", True, "3.8M"),
    ("Prism Parivaar", "Colors of home, light of family.", "/content/bollywood_6.png", SAMPLE_VIDEO_2, "Bollywood", False, "1.5M"),
]

for title, desc, img, video, cat, premium, views in content_data:
    cursor.execute("""
        INSERT INTO contents (title, description, thumbnail_url, video_url, category, is_premium, views, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (title, desc, img, video, cat, premium, views, datetime.utcnow()))

conn.commit()
conn.close()
print("Database seeded successfully with 10 items.")
