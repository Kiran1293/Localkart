import os
from app import create_app
from app.extensions import db
from app import models  # noqa: F401 - register SQLAlchemy metadata

app = create_app()

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    port = int(os.getenv("PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "true").lower() in ("1", "true", "yes")
    app.run(host="0.0.0.0", port=port, debug=debug)
