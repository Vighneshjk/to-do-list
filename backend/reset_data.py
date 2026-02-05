from app import app, db

print("Wiping all user data...")
try:
    with app.app_context():
        db.drop_all()
        db.create_all()
    print("SUCCESS: All users and tasks have been deleted.")
except Exception as e:
    print(f"ERROR: {e}")
