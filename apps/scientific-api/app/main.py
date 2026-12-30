from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from calculators.science import (
    compute_free_fall,
    compute_newton_second_law,
    compute_pendulum_period,
    compute_projectile_trajectory,
    solve_quadratic,
)

app = FastAPI(
    title="Aetheria Academy Scientific Computing API",
    version="1.0.0",
    description="Deterministic scientific calculators powered by Python & NumPy for Aetheria Academy.",
)


class Newton2Request(BaseModel):
    net_force: float
    mass: float = Field(gt=0)


class FreeFallRequest(BaseModel):
    g: float = Field(default=9.8, gt=0)
    t: float = Field(ge=0)
    v0: float = 0.0


class PendulumRequest(BaseModel):
    length: float = Field(gt=0)
    g: float = Field(default=9.8, gt=0)
    angle_deg: float = Field(default=10.0, ge=-89.0, le=89.0)


class QuadraticRequest(BaseModel):
    a: float
    b: float
    c: float


class ProjectileRequest(BaseModel):
    v0: float = Field(ge=0)
    angle_deg: float = Field(ge=0, le=90)
    g: float = Field(default=9.8, gt=0)
    h0: float = Field(default=0.0, ge=0)


@app.get("/health")
def health():
    return {"status": "ok", "service": "aetheria-scientific-api"}


@app.post("/api/v1/physics/newton-second-law")
def api_newton2(req: Newton2Request):
    try:
        return compute_newton_second_law(req.net_force, req.mass)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@app.post("/api/v1/physics/free-fall")
def api_free_fall(req: FreeFallRequest):
    return compute_free_fall(req.g, req.t, req.v0)


@app.post("/api/v1/physics/pendulum")
def api_pendulum(req: PendulumRequest):
    return compute_pendulum_period(req.length, req.g, req.angle_deg)


@app.post("/api/v1/physics/projectile")
def api_projectile(req: ProjectileRequest):
    return compute_projectile_trajectory(req.v0, req.angle_deg, req.g, req.h0)


@app.post("/api/v1/math/quadratic")
def api_quadratic(req: QuadraticRequest):
    return solve_quadratic(req.a, req.b, req.c)
