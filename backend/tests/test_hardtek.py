"""Hardtek API backend tests - contact endpoint, health check"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')


class TestHealth:
    def test_root_health(self):
        r = requests.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert "Hardtek" in data["message"] or "running" in data["message"].lower()
        print(f"Health: {data}")


class TestContact:
    def test_post_contact_valid(self):
        payload = {
            "name": "TEST_User",
            "email": "test@example.com",
            "service": "Réparation PC",
            "message": "TEST_Hello this is a test message"
        }
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert data["name"] == "TEST_User"
        assert data["email"] == "test@example.com"
        assert data["service"] == "Réparation PC"
        assert "id" in data
        assert "_id" not in data
        print(f"POST contact: {data}")

    def test_post_contact_no_service(self):
        payload = {"name": "TEST_NoService", "email": "ns@example.com", "message": "No service test"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert "_id" not in data
        print(f"No service: {data}")

    def test_post_contact_invalid_email(self):
        payload = {"name": "Test", "email": "not-an-email", "message": "msg"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422
        print(f"Invalid email response: {r.status_code}")

    def test_post_contact_missing_name(self):
        payload = {"email": "test@example.com", "message": "msg"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422

    def test_post_contact_missing_message(self):
        payload = {"name": "Test", "email": "test@example.com"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 422

    def test_get_contact_list(self):
        r = requests.get(f"{BASE_URL}/api/contact")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        for item in data[:5]:
            assert "_id" not in item
            assert "id" in item
            assert "name" in item
        print(f"GET contact list: {len(data)} items")
