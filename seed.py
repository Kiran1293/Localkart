import argparse
from app import create_app
from app.seed import seed_database


def main():
    parser = argparse.ArgumentParser(description="Seed LocalKart database with realistic sample data.")
    parser.add_argument(
        "--reset",
        action="store_true",
        help="Drop and recreate all tables before seeding (destructive!).",
    )
    args = parser.parse_args()

    app = create_app(auto_seed=False)
    with app.app_context():
        result = seed_database(force=args.reset)
        if result.get("seeded"):
            print("LocalKart database seeded successfully:", result)
        else:
            print("Seed skipped:", result.get("reason"))


if __name__ == "__main__":
    main()
