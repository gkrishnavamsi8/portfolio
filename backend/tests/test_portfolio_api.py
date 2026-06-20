"""Backend API tests for the Portfolio app."""
import os
import time
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://portfolio-hub-3143.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root ----------
class TestRoot:
    def test_root_message(self, session):
        r = session.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("message") == "Portfolio API live"


# ---------- Contact endpoints ----------
class TestContact:
    def test_post_contact_valid(self, session):
        payload = {
            "name": "TEST_Alice",
            "email": "test_alice@example.com",
            "company": "TEST_Corp",
            "message": "Hello from automated test",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["company"] == payload["company"]
        assert data["message"] == payload["message"]
        assert "created_at" in data and len(data["created_at"]) > 0

    def test_post_contact_without_company(self, session):
        payload = {
            "name": "TEST_Bob",
            "email": "test_bob@example.com",
            "message": "No company test",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["company"] in (None, "")

    def test_post_contact_invalid_email(self, session):
        payload = {"name": "TEST_Bad", "email": "not-an-email", "message": "x"}
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_post_contact_empty_name(self, session):
        payload = {"name": "", "email": "test_x@example.com", "message": "ok"}
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_post_contact_empty_message(self, session):
        payload = {"name": "TEST_Empty", "email": "test_e@example.com", "message": ""}
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 422

    def test_get_contacts_sorted_desc(self, session):
        # Create two messages with a small delay to enforce ordering
        first = {"name": "TEST_Order1", "email": "ord1@example.com", "message": "first"}
        r1 = session.post(f"{API}/contact", json=first)
        assert r1.status_code == 200
        first_id = r1.json()["id"]
        time.sleep(1.1)
        second = {"name": "TEST_Order2", "email": "ord2@example.com", "message": "second"}
        r2 = session.post(f"{API}/contact", json=second)
        assert r2.status_code == 200
        second_id = r2.json()["id"]

        rg = session.get(f"{API}/contact")
        assert rg.status_code == 200
        msgs = rg.json()
        assert isinstance(msgs, list) and len(msgs) >= 2
        ids = [m["id"] for m in msgs]
        # Recently created second message should appear before first
        assert second_id in ids and first_id in ids
        assert ids.index(second_id) < ids.index(first_id)

        # Validate descending by created_at on first two entries
        ts = [m["created_at"] for m in msgs[:2]]
        assert ts[0] >= ts[1]


# ---------- Static resume file ----------
class TestResume:
    def test_resume_file_available(self, session):
        r = session.get(f"{BASE_URL}/resume.txt")
        assert r.status_code == 200
        assert len(r.text) > 50
