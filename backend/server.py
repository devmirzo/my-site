from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime
from telegram import Bot
import asyncio

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Telegram Bot
telegram_token = os.environ.get('TELEGRAM_BOT_TOKEN')
admin_chat_id = os.environ.get('ADMIN_CHAT_ID')

bot = None
if telegram_token:
    bot = Bot(token=telegram_token)

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Models
class PersonalInfo(BaseModel):
    id: Optional[str] = Field(default=None)
    name: str
    profession: str
    title: str
    description: str
    profileImage: str
    location: str
    email: EmailStr
    phone: str

class Education(BaseModel):
    degree: str
    institution: str
    year: str

class AboutInfo(BaseModel):
    id: Optional[str] = Field(default=None)
    bio: str
    experience: str
    projects: str
    clients: str
    education: List[Education]

class Skill(BaseModel):
    id: Optional[str] = Field(default=None)
    name: str
    level: int
    category: str
    icon: str

class Project(BaseModel):
    id: Optional[str] = Field(default=None)
    title: str
    description: str
    technologies: List[str]
    category: str
    image: str
    liveUrl: str
    githubUrl: str
    featured: bool

class SocialLink(BaseModel):
    id: Optional[str] = Field(default=None)
    name: str
    url: str
    icon: str

class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class Contact(BaseModel):
    id: Optional[str] = Field(default=None)
    name: str
    email: str
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    telegram_sent: bool = False
    status: str = "new"

# Initialize database with sample data
async def init_database():
    # Check if data already exists
    personal_count = await db.personal_info.count_documents({})
    if personal_count > 0:
        return
    
    # Personal Info
    personal_data = {
        "name": "Humoyun Mirzo",
        "profession": "Full-stack Developer",
        "title": "Creative Full-stack Developer",
        "description": "Men zamonaviy veb-texnologiyalar yordamida mukammal digital yechimlar yarataman. Frontend va backend rivojlantirishda keng tajribaga egaman.",
        "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
        "location": "Toshkent, O'zbekiston",
        "email": "humoyun.mirzo@gmail.com",
        "phone": "+998 90 123 45 67"
    }
    await db.personal_info.insert_one(personal_data)
    
    # About Info
    about_data = {
        "bio": "Men 3+ yillik tajribaga ega Full-stack Developerrman. Zamonaviy veb-texnologiyalar va dizayn tamoyillari bilan ishlashni yaxshi ko'raman. Har bir loyihada sifat va foydalanuvchi tajribasiga alohida e'tibor beraman.",
        "experience": "3+ Years",
        "projects": "50+ Projects",
        "clients": "25+ Clients",
        "education": [
            {
                "degree": "Dasturlash kurslari",
                "institution": "IT Academy",
                "year": "2021-2022"
            },
            {
                "degree": "Kompyuter Injiniringi",
                "institution": "TATU",
                "year": "2020-2024"
            }
        ]
    }
    await db.about_info.insert_one(about_data)
    
    # Skills
    skills_data = [
        {"name": "JavaScript", "level": 90, "category": "Frontend", "icon": "code"},
        {"name": "React", "level": 85, "category": "Frontend", "icon": "components"},
        {"name": "Photoshop", "level": 75, "category": "Design", "icon": "image"},
        {"name": "Node.js", "level": 80, "category": "Backend", "icon": "server"},
        {"name": "MongoDB", "level": 75, "category": "Database", "icon": "database"},
        {"name": "Git", "level": 85, "category": "Tools", "icon": "git-branch"}
    ]
    await db.skills.insert_many(skills_data)
    
    # Projects
    projects_data = [
        {
            "title": "E-commerce Platform",
            "description": "Zamonaviy onlayn do'kon platformasi React va Node.js yordamida yaratilgan",
            "technologies": ["React", "Node.js", "MongoDB", "Stripe"],
            "category": "Web Development",
            "image": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
            "liveUrl": "#",
            "githubUrl": "#",
            "featured": True
        },
        {
            "title": "Task Management App",
            "description": "Jamoa uchun vazifalarni boshqarish ilovasi real-time yangilanishlar bilan",
            "technologies": ["React", "Socket.io", "Express", "PostgreSQL"],
            "category": "Web App",
            "image": "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop",
            "liveUrl": "#",
            "githubUrl": "#",
            "featured": True
        },
        {
            "title": "Brand Design System",
            "description": "Kompaniya uchun to'liq brand identifikatsiya va dizayn tizimi",
            "technologies": ["Photoshop", "Figma", "Illustrator"],
            "category": "Design",
            "image": "https://images.unsplash.com/photo-1558655146-d09347e92766?w=500&h=300&fit=crop",
            "liveUrl": "#",
            "githubUrl": "#",
            "featured": False
        }
    ]
    await db.projects.insert_many(projects_data)
    
    # Social Links
    social_data = [
        {"name": "GitHub", "url": "https://github.com/humoyunmirzo", "icon": "github"},
        {"name": "LinkedIn", "url": "https://linkedin.com/in/humoyunmirzo", "icon": "linkedin"},
        {"name": "Telegram", "url": "https://t.me/humoyunmirzo", "icon": "send"},
        {"name": "Instagram", "url": "https://instagram.com/humoyunmirzo", "icon": "instagram"}
    ]
    await db.social_links.insert_many(social_data)

# Helper function for Telegram message
async def send_telegram_message(message: str):
    if not bot or not admin_chat_id:
        return False
    
    try:
        await bot.send_message(chat_id=admin_chat_id, text=message, parse_mode='HTML')
        return True
    except Exception as e:
        logging.error(f"Telegram message send error: {e}")
        return False

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Portfolio API"}

@api_router.get("/personal-info", response_model=PersonalInfo)
async def get_personal_info():
    personal = await db.personal_info.find_one()
    if not personal:
        raise HTTPException(status_code=404, detail="Personal info not found")
    personal['id'] = str(personal.get('_id'))
    return PersonalInfo(**personal)

@api_router.get("/about-info", response_model=AboutInfo)
async def get_about_info():
    about = await db.about_info.find_one()
    if not about:
        raise HTTPException(status_code=404, detail="About info not found")
    about['id'] = str(about.get('_id'))
    return AboutInfo(**about)

@api_router.get("/skills", response_model=List[Skill])
async def get_skills():
    skills = await db.skills.find().to_list(100)
    for skill in skills:
        skill['id'] = str(skill.get('_id'))
    return [Skill(**skill) for skill in skills]

@api_router.get("/projects", response_model=List[Project])
async def get_projects(category: Optional[str] = None):
    query = {}
    if category and category != "All":
        query["category"] = category
    
    projects = await db.projects.find(query).to_list(100)
    for project in projects:
        project['id'] = str(project.get('_id'))
    return [Project(**project) for project in projects]

@api_router.get("/project-categories")
async def get_project_categories():
    categories = await db.projects.distinct("category")
    return ["All"] + sorted(categories)

@api_router.get("/social-links", response_model=List[SocialLink])
async def get_social_links():
    links = await db.social_links.find().to_list(100)
    for link in links:
        link['id'] = str(link.get('_id'))
    return [SocialLink(**link) for link in links]

@api_router.post("/contact")
async def submit_contact(contact_request: ContactRequest):
    try:
        # Save to database
        contact_data = contact_request.dict()
        contact_data['timestamp'] = datetime.utcnow()
        contact_data['telegram_sent'] = False
        contact_data['status'] = 'new'
        
        result = await db.contacts.insert_one(contact_data)
        
        # Send telegram message
        telegram_message = f"""
🆕 <b>Yangi Portfolio Xabari</b>

👤 <b>Ism:</b> {contact_request.name}
📧 <b>Email:</b> {contact_request.email}
📝 <b>Mavzu:</b> {contact_request.subject}

💬 <b>Xabar:</b>
{contact_request.message}

⏰ <b>Vaqt:</b> {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
        """
        
        telegram_sent = await send_telegram_message(telegram_message)
        
        # Update telegram_sent status
        if telegram_sent:
            await db.contacts.update_one(
                {"_id": result.inserted_id},
                {"$set": {"telegram_sent": True}}
            )
        
        return {
            "status": "success",
            "message": "Xabar muvaffaqiyatli yuborildi!" + (" Telegram botga ham jo'natildi." if telegram_sent else ""),
            "telegram_sent": telegram_sent
        }
        
    except Exception as e:
        logging.error(f"Contact submission error: {e}")
        raise HTTPException(status_code=500, detail="Xabar yuborishda xatolik yuz berdi")

@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    contacts = await db.contacts.find().sort("timestamp", -1).to_list(100)
    for contact in contacts:
        contact['id'] = str(contact.get('_id'))
    return [Contact(**contact) for contact in contacts]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    await init_database()
    logger.info("Database initialized")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()