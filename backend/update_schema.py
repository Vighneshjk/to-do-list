
from app import db, app
import os

print("Applying DB migration for Alarm Repeat/Interval...")
try:
    with app.app_context():
        
        db.drop_all()
        db.create_all()
    print("SUCCESS: Database schema updated.")
except Exception as e:
    print(f"ERROR: {e}")
