
from app import db, app
import os

print("Recreating database tables...")
try:
    if not os.path.exists('instance'):
        os.makedirs('instance')
        
    with app.app_context():
        db.create_all()
    print("SUCCESS: Database tables created.")
except Exception as e:
    print(f"ERROR: {e}")
