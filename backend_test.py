#!/usr/bin/env python3
"""
Portfolio Backend API Testing Suite
Tests all backend endpoints for the Portfolio application
"""

import requests
import json
import sys
import os
from datetime import datetime
from typing import Dict, Any, List

# Get backend URL from frontend .env
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return None
    return None

BACKEND_URL = get_backend_url()
if not BACKEND_URL:
    print("❌ Could not get REACT_APP_BACKEND_URL from frontend/.env")
    sys.exit(1)

print(f"🔗 Testing Backend URL: {BACKEND_URL}")

class PortfolioAPITester:
    def __init__(self, base_url: str):
        self.base_url = base_url.rstrip('/')
        self.session = requests.Session()
        self.session.headers.update({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        })
        self.results = []
        
    def log_result(self, test_name: str, success: bool, details: str = "", response_data: Any = None):
        """Log test result"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"   {details}")
        if response_data and not success:
            print(f"   Response: {response_data}")
        print()
        
        self.results.append({
            'test': test_name,
            'success': success,
            'details': details,
            'response_data': response_data
        })
    
    def test_health_check(self):
        """Test GET /api/ endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/")
            if response.status_code == 200:
                data = response.json()
                if data.get('message') == 'Portfolio API':
                    self.log_result("Health Check", True, f"Status: {response.status_code}, Message: {data.get('message')}")
                else:
                    self.log_result("Health Check", False, f"Unexpected response: {data}")
            else:
                self.log_result("Health Check", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Health Check", False, f"Exception: {str(e)}")
    
    def test_personal_info(self):
        """Test GET /api/personal-info endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/personal-info")
            if response.status_code == 200:
                data = response.json()
                required_fields = ['name', 'profession', 'description', 'email', 'phone', 'location']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    self.log_result("Personal Info API", True, 
                                  f"All required fields present: {', '.join(required_fields)}")
                else:
                    self.log_result("Personal Info API", False, 
                                  f"Missing fields: {', '.join(missing_fields)}", data)
            else:
                self.log_result("Personal Info API", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Personal Info API", False, f"Exception: {str(e)}")
    
    def test_about_info(self):
        """Test GET /api/about-info endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/about-info")
            if response.status_code == 200:
                data = response.json()
                required_fields = ['bio', 'experience', 'education']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields and isinstance(data.get('education'), list):
                    self.log_result("About Info API", True, 
                                  f"All required fields present, education has {len(data['education'])} entries")
                else:
                    self.log_result("About Info API", False, 
                                  f"Missing fields: {missing_fields} or education not a list", data)
            else:
                self.log_result("About Info API", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("About Info API", False, f"Exception: {str(e)}")
    
    def test_skills(self):
        """Test GET /api/skills endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/skills")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    skill = data[0]
                    required_fields = ['name', 'level', 'category', 'icon']
                    missing_fields = [field for field in required_fields if field not in skill]
                    
                    if not missing_fields:
                        self.log_result("Skills API", True, 
                                      f"Found {len(data)} skills with all required fields")
                    else:
                        self.log_result("Skills API", False, 
                                      f"Skills missing fields: {missing_fields}", skill)
                else:
                    self.log_result("Skills API", False, "No skills found or not a list", data)
            else:
                self.log_result("Skills API", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Skills API", False, f"Exception: {str(e)}")
    
    def test_projects(self):
        """Test GET /api/projects endpoint (all projects)"""
        try:
            response = self.session.get(f"{self.base_url}/api/projects")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    project = data[0]
                    required_fields = ['title', 'description', 'technologies', 'category', 'image']
                    missing_fields = [field for field in required_fields if field not in project]
                    
                    if not missing_fields:
                        self.log_result("Projects API (All)", True, 
                                      f"Found {len(data)} projects with all required fields")
                    else:
                        self.log_result("Projects API (All)", False, 
                                      f"Projects missing fields: {missing_fields}", project)
                else:
                    self.log_result("Projects API (All)", False, "No projects found or not a list", data)
            else:
                self.log_result("Projects API (All)", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Projects API (All)", False, f"Exception: {str(e)}")
    
    def test_projects_filtered(self):
        """Test GET /api/projects?category=Web Development endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/projects?category=Web Development")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    web_dev_projects = [p for p in data if p.get('category') == 'Web Development']
                    if len(web_dev_projects) == len(data):
                        self.log_result("Projects API (Filtered)", True, 
                                      f"Found {len(data)} Web Development projects")
                    else:
                        self.log_result("Projects API (Filtered)", False, 
                                      f"Filter not working properly: {len(web_dev_projects)}/{len(data)} match", data)
                else:
                    self.log_result("Projects API (Filtered)", False, "Response not a list", data)
            else:
                self.log_result("Projects API (Filtered)", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Projects API (Filtered)", False, f"Exception: {str(e)}")
    
    def test_project_categories(self):
        """Test GET /api/project-categories endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/project-categories")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and "All" in data:
                    self.log_result("Project Categories API", True, 
                                  f"Found {len(data)} categories including 'All': {data}")
                else:
                    self.log_result("Project Categories API", False, 
                                  "Categories not a list or missing 'All'", data)
            else:
                self.log_result("Project Categories API", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Project Categories API", False, f"Exception: {str(e)}")
    
    def test_social_links(self):
        """Test GET /api/social-links endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/social-links")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    link = data[0]
                    required_fields = ['name', 'url', 'icon']
                    missing_fields = [field for field in required_fields if field not in link]
                    
                    if not missing_fields:
                        self.log_result("Social Links API", True, 
                                      f"Found {len(data)} social links with all required fields")
                    else:
                        self.log_result("Social Links API", False, 
                                      f"Social links missing fields: {missing_fields}", link)
                else:
                    self.log_result("Social Links API", False, "No social links found or not a list", data)
            else:
                self.log_result("Social Links API", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Social Links API", False, f"Exception: {str(e)}")
    
    def test_contact_form(self):
        """Test POST /api/contact endpoint - CRITICAL TEST"""
        contact_data = {
            "name": "John Smith",
            "email": "john.smith@example.com",
            "subject": "Portfolio Inquiry",
            "message": "Hello! I'm interested in your portfolio and would like to discuss a potential project collaboration."
        }
        
        try:
            response = self.session.post(f"{self.base_url}/api/contact", json=contact_data)
            if response.status_code == 200:
                data = response.json()
                required_fields = ['status', 'message', 'telegram_sent']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    telegram_status = "✅ Sent" if data.get('telegram_sent') else "❌ Failed"
                    self.log_result("Contact Form API", True, 
                                  f"Status: {data.get('status')}, Telegram: {telegram_status}")
                    
                    # Additional check for telegram integration
                    if not data.get('telegram_sent'):
                        print("   ⚠️  WARNING: Telegram message was not sent - check bot token and chat ID")
                else:
                    self.log_result("Contact Form API", False, 
                                  f"Missing response fields: {missing_fields}", data)
            else:
                self.log_result("Contact Form API", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Contact Form API", False, f"Exception: {str(e)}")
    
    def test_contacts_list(self):
        """Test GET /api/contacts endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/api/contacts")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    if len(data) > 0:
                        contact = data[0]
                        required_fields = ['name', 'email', 'subject', 'message', 'timestamp']
                        missing_fields = [field for field in required_fields if field not in contact]
                        
                        if not missing_fields:
                            self.log_result("Contacts List API", True, 
                                          f"Found {len(data)} contacts with all required fields")
                        else:
                            self.log_result("Contacts List API", False, 
                                          f"Contacts missing fields: {missing_fields}", contact)
                    else:
                        self.log_result("Contacts List API", True, "No contacts found (empty list is valid)")
                else:
                    self.log_result("Contacts List API", False, "Response not a list", data)
            else:
                self.log_result("Contacts List API", False, f"Status: {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Contacts List API", False, f"Exception: {str(e)}")
    
    def test_invalid_endpoints(self):
        """Test error handling for invalid endpoints"""
        try:
            response = self.session.get(f"{self.base_url}/api/nonexistent")
            if response.status_code == 404:
                self.log_result("Error Handling (404)", True, "Correctly returns 404 for invalid endpoint")
            else:
                self.log_result("Error Handling (404)", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Error Handling (404)", False, f"Exception: {str(e)}")
    
    def test_invalid_contact_data(self):
        """Test contact form with invalid data"""
        invalid_data = {
            "name": "",  # Empty name
            "email": "invalid-email",  # Invalid email
            "subject": "",  # Empty subject
            "message": ""  # Empty message
        }
        
        try:
            response = self.session.post(f"{self.base_url}/api/contact", json=invalid_data)
            if response.status_code == 422:  # Validation error
                self.log_result("Contact Form Validation", True, "Correctly validates invalid data")
            elif response.status_code == 400:
                self.log_result("Contact Form Validation", True, "Correctly rejects invalid data")
            else:
                self.log_result("Contact Form Validation", False, 
                              f"Expected 422 or 400, got {response.status_code}", response.text)
        except Exception as e:
            self.log_result("Contact Form Validation", False, f"Exception: {str(e)}")
    
    def run_all_tests(self):
        """Run all tests"""
        print("🚀 Starting Portfolio Backend API Tests")
        print("=" * 50)
        
        # Core API tests
        self.test_health_check()
        self.test_personal_info()
        self.test_about_info()
        self.test_skills()
        self.test_projects()
        self.test_projects_filtered()
        self.test_project_categories()
        self.test_social_links()
        
        # Critical contact form test
        print("🔥 CRITICAL TEST: Contact Form & Telegram Integration")
        self.test_contact_form()
        self.test_contacts_list()
        
        # Error handling tests
        print("🛡️  Error Handling Tests")
        self.test_invalid_endpoints()
        self.test_invalid_contact_data()
        
        # Summary
        print("=" * 50)
        print("📊 TEST SUMMARY")
        print("=" * 50)
        
        passed = sum(1 for r in self.results if r['success'])
        total = len(self.results)
        
        print(f"Total Tests: {total}")
        print(f"Passed: {passed}")
        print(f"Failed: {total - passed}")
        print(f"Success Rate: {(passed/total)*100:.1f}%")
        
        if total - passed > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.results:
                if not result['success']:
                    print(f"  - {result['test']}: {result['details']}")
        
        print("\n✅ PASSED TESTS:")
        for result in self.results:
            if result['success']:
                print(f"  - {result['test']}")
        
        return passed == total

if __name__ == "__main__":
    tester = PortfolioAPITester(BACKEND_URL)
    success = tester.run_all_tests()
    
    if success:
        print("\n🎉 All tests passed!")
        sys.exit(0)
    else:
        print("\n💥 Some tests failed!")
        sys.exit(1)