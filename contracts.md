# Portfolio Backend API Contracts

## Overview
Full-stack portfolio website uchun backend API contracts. Frontend mock data ni backend integration bilan almashtirish.

## Environment Variables (.env)
```
TELEGRAM_BOT_TOKEN=8243610732:AAFpoGfltQwsEXBeUUh5buOGjM9xRvPApY4
ADMIN_CHAT_ID=<admin_telegram_chat_id>
MONGO_URL=<existing_mongo_url>
DB_NAME=<existing_db_name>
```

## API Endpoints

### 1. Personal Info
**GET** `/api/personal-info`
- **Response**: Personal ma'lumotlar (name, profession, description, etc.)
- **Mock data**: `personalInfo` object from mock.js

### 2. About Info  
**GET** `/api/about-info`
- **Response**: About sahifasi ma'lumotlari (bio, experience, education, etc.)
- **Mock data**: `aboutInfo` object from mock.js

### 3. Skills
**GET** `/api/skills`
- **Response**: Skills array with progress levels
- **Mock data**: `skills` array from mock.js

### 4. Projects
**GET** `/api/projects`
- **Response**: Projects array
- **Query params**: `category` (optional) - filter by category
- **Mock data**: `projects` array from mock.js

**GET** `/api/project-categories`
- **Response**: Available project categories
- **Mock data**: `projectCategories` array from mock.js

### 5. Social Links
**GET** `/api/social-links`
- **Response**: Social media links array
- **Mock data**: `socialLinks` array from mock.js

### 6. Contact Form (NEW - Telegram Integration)
**POST** `/api/contact`
- **Request Body**:
  ```json
  {
    "name": "string",
    "email": "string", 
    "subject": "string",
    "message": "string"
  }
  ```
- **Response**: 
  ```json  
  {
    "status": "success",
    "message": "Xabar yuborildi va Telegram botga jo'natildi"
  }
  ```
- **Functionality**: 
  - MongoDB ga contact xabarni saqlash
  - Telegram bot orqali admin ga xabar yuborish
  - Formatted message with user details

## MongoDB Collections

### 1. personal_info
```json
{
  "_id": ObjectId,
  "name": "string",
  "profession": "string", 
  "description": "string",
  "profileImage": "string",
  "location": "string",
  "email": "string",
  "phone": "string"
}
```

### 2. about_info
```json
{
  "_id": ObjectId,
  "bio": "string",
  "experience": "string",
  "projects": "string", 
  "clients": "string",
  "education": [
    {
      "degree": "string",
      "institution": "string",
      "year": "string"
    }
  ]
}
```

### 3. skills  
```json
{
  "_id": ObjectId,
  "name": "string",
  "level": number,
  "category": "string", 
  "icon": "string"
}
```

### 4. projects
```json
{
  "_id": ObjectId,
  "title": "string",
  "description": "string",
  "technologies": ["string"],
  "category": "string",
  "image": "string",
  "liveUrl": "string", 
  "githubUrl": "string",
  "featured": boolean
}
```

### 5. social_links
```json
{
  "_id": ObjectId,
  "name": "string",
  "url": "string",
  "icon": "string"
}
```

### 6. contacts (NEW)
```json
{
  "_id": ObjectId,
  "name": "string",
  "email": "string",
  "subject": "string", 
  "message": "string",
  "timestamp": Date,
  "telegram_sent": boolean,
  "status": "string" // "new", "read", "replied"
}
```

## Telegram Integration Details

### Message Format
Admin ga yuborladigan xabar formati:
```
🆕 Yangi Portfolio Xabari

👤 Ism: {name}
📧 Email: {email}  
📝 Mavzu: {subject}

💬 Xabar:
{message}

⏰ Vaqt: {timestamp}
```

### Implementation Notes
1. Frontend da mock.js dan foydalanish o'rniga backend API calls
2. Contact form submit qilinganda Telegram bot ga xabar yuborish
3. Error handling va validation
4. Loading states va success messages
5. All API endpoints `/api` prefix bilan

## Frontend Integration Changes

### Remove Mock Data Usage
- `mock.js` dan import qilishni o'chirish
- API calls bilan almashtirish
- Loading states qo'shish
- Error handling

### Contact Form Integration  
- Form submit da `/api/contact` ga POST request
- Success message ko'rsatish
- Telegram orqali yuborilganini bildirish
- Form reset qilish

## Testing Requirements
1. Backend API endpoints testing
2. Telegram bot integration testing  
3. Contact form end-to-end testing
4. MongoDB data operations testing
5. Frontend-backend integration testing