from flask import Flask, request, jsonify
from flask_migrate import Migrate
from flask_cors import CORS

from config import Configuration
from models import db, User, TrainingPlan

app = Flask(__name__)
app.config.from_object(Configuration)
db.init_app(app)
migrate = Migrate(app, db)

CORS(app)

@app.route("/")
def home():
    return {"message": "API running"}

@app.route("/users", methods=["POST"])
def create_user():
    data = request.json

    user = User(email=data["email"], user_data=data["user_data"])
    db.session.add(user)
    db.session.commit()

    return jsonify({"id": user.id, "email": user.email})

@app.route("/plans", methods=["POST"])
def create_plan():
    data = request.json

    plan = TrainingPlan(
        user_id=data["user_id"],
        plan_json=data["plan_json"]
    )

    db.session.add(plan)
    db.session.commit()

    return jsonify({"plan_id": plan.id})



if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
