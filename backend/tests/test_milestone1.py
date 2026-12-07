from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json() == {"status": "ok"}


def test_auth_farms_and_activities_flow():
    # 1. Register
    reg = client.post(
        "/api/v1/auth/register",
        json={
            "email": "ramesh@agrisentry.test",
            "password": "StrongPassword123!",
            "name": "Ramesh Patil",
            "farm_name": "Kaveri Delta Plot",
            "location_label": "Thanjavur, TN",
            "region_code": "IN-TN",
            "acreage": 3.5,
        },
    )
    assert reg.status_code == 201
    token = reg.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Get /me
    me = client.get("/api/v1/auth/me", headers=headers)
    assert me.status_code == 200
    assert me.json()["name"] == "Ramesh Patil"

    # 3. Create & List Farm
    farm = client.post(
        "/api/v1/farms",
        headers=headers,
        json={
            "name": "East Paddy Bund",
            "location_label": "Thanjavur",
            "acreage": 3.5,
            "crop_type": "Paddy",
        },
    )
    assert farm.status_code == 201
    farms_list = client.get("/api/v1/farms", headers=headers)
    assert len(farms_list.json()) >= 1

    # 4. Create & List Activity
    act = client.post(
        "/api/v1/activities",
        headers=headers,
        json={
            "category": "Crop cultivation",
            "species_or_crop": "Paddy",
            "scale_label": "3.5 acres",
            "byproducts": "Paddy straw",
        },
    )
    assert act.status_code == 201
    acts_list = client.get("/api/v1/activities", headers=headers)
    assert len(acts_list.json()) >= 1
