from flask import Flask, request, jsonify
from flask_migrate import Migrate
from flask_cors import CORS

from config import Config
from models import db, User, TrainingPlan

app = Flask(__name__)
app.config.from_object(Config)

db.init_app(app)
migrate = Migrate(app, db)

CORS(app)

@app.route("/")
def home():
    return {"message": "API running"}

@app.route("/users", methods=["POST"])
def create_user():
    data = request.json

    user = User(email=data["email"])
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

@app.route("/plans/<int:user_id>", methods=["GET"])
def get_active_plan(user_id):
    plan = TrainingPlan.query.filter_by(
        user_id=user_id,
        is_active=True
    ).first()

    if not plan:
        return jsonify({"error": "No active plan"}), 404

    return jsonify({
        "plan_id": plan.id,
        "plan": plan.plan_json
    })

@app.route("/plans/<int:plan_id>", methods=["PUT"])
def update_plan(plan_id):
    data = request.json

    plan = TrainingPlan.query.get(plan_id)

    if not plan:
        return jsonify({"error": "Plan not found"}), 404

    plan.plan_json = data["plan_json"]

    db.session.commit()

    return jsonify({"message": "updated"})

if __name__ == "__main__":
    app.run(debug=True)
