import math
import sys
from pathlib import Path
from fastapi.testclient import TestClient

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from app.main import app  # noqa: E402

client = TestClient(app)


def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_newton_second_law_acceptance():
    r1 = client.post("/api/v1/physics/newton-second-law", json={"net_force": 20, "mass": 5})
    assert r1.status_code == 200
    assert math.isclose(r1.json()["acceleration"], 4.0, rel_tol=1e-6)

    r2 = client.post("/api/v1/physics/newton-second-law", json={"net_force": 20, "mass": 10})
    assert r2.status_code == 200
    assert math.isclose(r2.json()["acceleration"], 2.0, rel_tol=1e-6)


def test_free_fall_acceptance():
    r = client.post("/api/v1/physics/free-fall", json={"g": 9.8, "t": 2.0, "v0": 0.0})
    assert r.status_code == 200
    assert math.isclose(r.json()["distance"], 19.6, rel_tol=1e-6)


def test_pendulum_acceptance():
    r = client.post("/api/v1/physics/pendulum", json={"length": 1.0, "g": 9.8, "angle_deg": 5.0})
    assert r.status_code == 200
    assert math.isclose(r.json()["small_angle_period"], 2.007, abs_tol=0.002)


def test_quadratic_roots_acceptance():
    r = client.post("/api/v1/math/quadratic", json={"a": 1, "b": -5, "c": 6})
    assert r.status_code == 200
    assert r.json()["roots"] == [2.0, 3.0]

    r_lin = client.post("/api/v1/math/quadratic", json={"a": 0, "b": 2, "c": -6})
    assert r_lin.status_code == 200
    assert r_lin.json()["degenerate_linear"] is True
    assert r_lin.json()["roots"] == [3.0]
