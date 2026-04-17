from datetime import date, datetime
from random import Random, choice, randint

from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_migrate import Migrate

from config import Configuration
from models import TrainingPlan, User, db

app = Flask(__name__)
app.config.from_object(Configuration)
db.init_app(app)
migrate = Migrate(app, db)
CORS(app)

WORKOUT_LIBRARY = [
    ("Tempo Builder", "Tempo Run", "Moderate", "45 min", ["10 min easy warm-up", "20 min tempo pace", "10 min steady finish", "5 min cool-down"]),
    ("Strength Foundation", "Strength", "Moderate", "50 min", ["Goblet squats 4x8", "Romanian deadlifts 4x8", "Walking lunges 3x10/leg", "Plank hold 3x45 sec"]),
    ("Interval Engine", "Interval Training", "Hard", "55 min", ["10 min warm-up jog", "6 x 400m hard / 200m easy", "10 min recovery jog", "Mobility reset"]),
    ("Long Endurance", "Long Run", "Easy", "70 min", ["15 min relaxed start", "40 min steady effort", "10 min easy finish", "5 min stretching"]),
    ("Recovery Session", "Recovery", "Easy", "35 min", ["5 min brisk walk", "20 min easy movement", "10 min mobility flow"]),
]

def build_workout_plan(target_date: date, index: int):
    rng = Random(target_date.toordinal() * 13 + index)

    title, workout_type, intensity, duration, exercises = choice(WORKOUT_LIBRARY)

    if len(exercises) < 4:
        # repeat last element until we have 4
        exercises = exercises + [exercises[-1]] * (4 - len(exercises))
    else:
        exercises = exercises[:4]  # trim if longer

    title = f"{title} #{index + 1}"
    done = target_date < date.today()

    return {
        "id": f"workout-{target_date.isoformat()}-{index}",
        "date": target_date.isoformat(),
        "title": title,
        "exercises": exercises,
        "done": done,
        "type": workout_type,
        "intensity": intensity,
        "duration": duration,
        "description": f"A {workout_type.lower()} session focused on consistent progress for {target_date.strftime('%B %d')}.",
        "coachNote": "Focus on staying consistent and moving with control. Quality matters more than speed in this phase.",
        "aiSummary": "Solid session logged. Keep building consistency and the plan will keep compounding in your favor.",
        "plan": [
            {"name": "Warm-up", "description": exercises[0], "duration": "10 min"},
            {"name": "Main block", "description": exercises[1], "duration": "20 min"},
            {"name": "Accessory work", "description": exercises[2], "duration": "15 min"},
            {"name": "Cool-down", "description": exercises[3], "duration": "10 min"},
        ],
    }

def generate_plan_for_range(year: int):
    plan = []
    current = date(year, 4, 1)
    end = date(year, 5, 30)
    index = 0
    while current <= end:
        if current.weekday() in {0, 2, 4, 5}:
            plan.append(build_workout_plan(current, index))
            index += 1
        current = current.fromordinal(current.toordinal() + 1)
    return plan


@app.route("/")
def home():
    return {"message": "API running"}


@app.route("/users/check-email", methods=["GET"])
def check_email():
    email = request.args.get("email", "").strip().lower()
    exists = False
    if email:
        exists = db.session.query(User.id).filter(User.email == email).first() is not None
    return jsonify({"exists": exists})


@app.route("/users", methods=["POST"])
def create_user():
    data = request.get_json() or {}
    email = (data.get("email") or "").strip().lower()
    user_data = data.get("user_data")

    if not email or not user_data:
        return jsonify({"error": "Email and user_data are required."}), 400

    if db.session.query(User.id).filter(User.email == email).first() is not None:
        return jsonify({"error": "Email already exists."}), 409

    user = User(email=email, user_data=user_data)
    db.session.add(user)
    db.session.commit()

    return jsonify({"id": user.id, "email": user.email}), 201


@app.route("/plans/generate", methods=["POST"])
def generate_plan():
    data = request.get_json() or {}
    user_id = data.get("user_id")
    if not user_id:
        return jsonify({"error": "user_id is required."}), 400

    user = db.session.get(User, user_id)
    if not user:
        return jsonify({"error": "User not found."}), 404

    active_plans = TrainingPlan.query.filter_by(user_id=user_id, is_active=True).all()
    for plan in active_plans:
        plan.is_active = False

    plan_json = generate_plan_for_range(datetime.now().year)
    training_plan = TrainingPlan(user_id=user_id, plan_json=plan_json, is_active=True)
    db.session.add(training_plan)
    db.session.commit()

    return jsonify({"plan_id": training_plan.id, "plan": plan_json}), 201


@app.route("/plans/<int:user_id>", methods=["GET"])
def get_active_plan(user_id):
    plan = TrainingPlan.query.filter_by(user_id=user_id, is_active=True).order_by(TrainingPlan.id.desc()).first()
    if not plan:
        return jsonify({"error": "No active plan"}), 404
    return jsonify({"plan_id": plan.id, "plan": plan.plan_json})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)