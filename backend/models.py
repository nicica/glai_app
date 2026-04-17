from flask_sqlalchemy import SQLAlchemy
from datetime import datetime, timezone, timedelta

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    user_data = db.Column(db.JSON, nullable=False)
    subscription_status = db.Column(db.String(50), default="registered")

    plans = db.relationship("TrainingPlan", backref="user", lazy=True)


class TrainingPlan(db.Model):
    __tablename__ = "training_plans"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    plan_json = db.Column(db.JSON, nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    valid_from = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    valid_to = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc) + timedelta(days=365))