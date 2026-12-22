import pytest
from httpx import ASGITransport, AsyncClient

from app.core.deps import get_session
from app.main import app
from app.tests.fixtures.fixtures import verify_user_helper  # noqa: F401


@pytest.fixture
async def client(session):
    async def override_session():
        yield session

    app.dependency_overrides[get_session] = override_session
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as c:
        yield c
    app.dependency_overrides.clear()


@pytest.mark.asyncio
async def test_register_login_create_request(client, session, verify_user_helper):
    email, password = "http@test.com", "123456"

    r = await client.post("/auth/register", json={"email": email, "password": password})
    assert r.status_code == 201, r.text

    await verify_user_helper(session, email)

    r = await client.post("/auth/login-json", json={"email": email, "password": password})
    assert r.status_code == 200, r.text
    headers = {"Authorization": f"Bearer {r.json()['access_token']}"}

    r = await client.post("/requests", json={"title": "Need help"}, headers=headers)
    assert r.status_code == 200, r.text
    request_id = r.json()["id"]

    r = await client.get(f"/requests/{request_id}/full", headers=headers)
    assert r.status_code == 200, r.text
    assert r.json()["request"]["title"] == "Need help"


@pytest.mark.asyncio
async def test_protected_route_without_token(client):
    r = await client.post("/requests", json={"title": "x"})
    assert r.status_code == 401
