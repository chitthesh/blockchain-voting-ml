from pymongo import MongoClient
import pandas as pd
from sklearn.ensemble import IsolationForest

client = MongoClient("mongodb://127.0.0.1:27017/")
db = client["voting"]
votes = list(db.votes.find())

if len(votes) < 5:
    print("Not enough data for ML")
    exit()

df = pd.DataFrame(votes)

# --- SAFETY FIXES ---
# If column missing, create it
if "deviceFingerprint" not in df.columns:
    df["deviceFingerprint"] = "unknown"

if "hour" not in df.columns:
    df["hour"] = 0

# Convert device fingerprint to numeric
df["device_id"] = df["deviceFingerprint"].astype("category").cat.codes

X = df[["hour", "device_id"]]

model = IsolationForest(contamination=0.2, random_state=42)
df["fraud"] = model.fit_predict(X)

suspects = df[df["fraud"] == -1]

print("\nSuspicious Votes:\n")
print(suspects[["voterId", "candidate", "hour"]])
