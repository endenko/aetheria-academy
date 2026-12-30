from __future__ import annotations
import math
from typing import Dict, List, Optional
import numpy as np


def compute_newton_second_law(net_force: float, mass: float) -> Dict[str, float]:
    if mass <= 0:
        raise ValueError("Khối lượng phải lớn hơn 0 kg.")
    acceleration = net_force / mass
    return {
        "net_force": round(net_force, 6),
        "mass": round(mass, 6),
        "acceleration": round(acceleration, 6),
    }


def compute_free_fall(g: float, t: float, v0: float = 0.0) -> Dict[str, float]:
    if g <= 0 or t < 0:
        raise ValueError("g phải dương và t phải không âm.")
    v = v0 + g * t
    s = v0 * t + 0.5 * g * (t ** 2)
    return {"velocity": round(v, 6), "distance": round(s, 6)}


def compute_pendulum_period(length: float, g: float = 9.8, angle_deg: float = 10.0) -> Dict[str, float]:
    if length <= 0 or g <= 0:
        raise ValueError("Chiều dài dây và gia tốc trọng trường phải dương.")
    small_angle_t = 2.0 * math.pi * math.sqrt(length / g)
    # Exact period via Arithmetic-Geometric Mean
    a = 1.0
    b = math.cos(math.radians(abs(angle_deg)) / 2.0)
    for _ in range(8):
        a, b = 0.5 * (a + b), math.sqrt(a * b)
    exact_t = small_angle_t / a if a > 1e-9 else small_angle_t
    return {
        "small_angle_period": round(small_angle_t, 6),
        "exact_period": round(exact_t, 6),
        "frequency": round(1.0 / small_angle_t, 6),
    }


def solve_quadratic(a: float, b: float, c: float) -> Dict[str, object]:
    if abs(a) < 1e-12:
        roots = [] if abs(b) < 1e-12 else [round(-c / b, 6)]
        return {"degenerate_linear": True, "discriminant": None, "roots": roots, "vertex": None}
    disc = b * b - 4.0 * a * c
    vx = -b / (2.0 * a)
    vy = a * vx * vx + b * vx + c
    roots: List[float] = []
    if disc > 1e-12:
        s = math.sqrt(disc)
        roots = sorted([round((-b - s) / (2 * a), 6), round((-b + s) / (2 * a), 6)])
    elif abs(disc) <= 1e-12:
        roots = [round(vx, 6)]
    return {
        "degenerate_linear": False,
        "discriminant": round(disc, 6),
        "roots": roots,
        "vertex": {"x": round(vx, 6), "y": round(vy, 6)},
    }


def compute_projectile_trajectory(
    v0: float, angle_deg: float, g: float = 9.8, h0: float = 0.0, steps: int = 50
) -> Dict[str, object]:
    if v0 < 0 or g <= 0 or h0 < 0:
        raise ValueError("Tham số ném xiên không hợp lệ.")
    rad = math.radians(angle_deg)
    vx = v0 * math.cos(rad)
    vy = v0 * math.sin(rad)
    t_flight = (vy + math.sqrt(max(0.0, vy * vy + 2.0 * g * h0))) / g
    ts = np.linspace(0.0, t_flight, max(2, steps))
    xs = vx * ts
    ys = np.maximum(0.0, h0 + vy * ts - 0.5 * g * ts * ts)
    return {
        "flight_duration": round(float(t_flight), 6),
        "range": round(float(vx * t_flight), 6),
        "max_height": round(float(h0 + (vy * vy) / (2.0 * g)), 6),
        "points": [{"t": round(float(t), 4), "x": round(float(x), 4), "y": round(float(y), 4)} for t, x, y in zip(ts, xs, ys)],
    }
