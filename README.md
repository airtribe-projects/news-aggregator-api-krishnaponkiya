[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=24323152&assignment_repo_type=AssignmentRepo)


# 📰 Personalized News Aggregator API

RESTful API documentation for the Personalized News Aggregator.

**Base URL**

```text
http://localhost:3000/api/v1
```

---

# 🔐 Authentication APIs

## 1. Register User

Creates a new user account.

### Endpoint

```http
POST /auth/register
```

### Request Body

```json
{
  "name": "Krishna",
  "email": "krishna@example.com",
  "password": "Password@123"
}
```

### Response

**201 Created**

```json
{
  "success": true,
  "data": {
    "id": "66abc123",
    "name": "Krishna",
    "email": "krishna@example.com"
  }
}
```

---

## 2. Login User

Authenticates a user and returns a JWT token.

### Endpoint

```http
POST /auth/login
```

### Request Body

```json
{
  "email": "krishna@example.com",
  "password": "Password@123"
}
```

### Response

**200 OK**

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "66abc123",
      "name": "Krishna",
      "email": "krishna@example.com"
    }
  }
}
```

---

# 👤 User APIs

All user APIs require authentication.

### Authorization Header

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## 3. Get User Profile

Returns the currently authenticated user's profile.

### Endpoint

```http
GET /users/profile
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Response

**200 OK**

```json
{
  "success": true,
  "data": {
    "_id": "66abc123",
    "name": "Krishna",
    "email": "krishna@example.com",
    "preferences": {
      "categories": [
        "technology",
        "business"
      ],
      "countries": [
        "in"
      ],
      "languages": [
        "en"
      ],
      "keywords": [
        "AI",
        "Node.js"
      ]
    }
  }
}
```

---

## 4. Update News Preferences

Updates the authenticated user's news preferences.

### Endpoint

```http
PUT /users/preferences
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

### Request Body

```json
{
  "categories": [
    "technology",
    "business"
  ],
  "countries": [
    "in"
  ],
  "languages": [
    "en"
  ],
  "keywords": [
    "AI",
    "Node.js",
    "JavaScript"
  ]
}
```

### Response

**200 OK**

```json
{
  "success": true,
  "data": {
    "categories": [
      "technology",
      "business"
    ],
    "countries": [
      "in"
    ],
    "languages": [
      "en"
    ],
    "keywords": [
      "AI",
      "Node.js",
      "JavaScript"
    ]
  }
}
```

---

# 📰 News APIs

All news APIs require authentication.

### Authorization

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## 5. Get News

Returns news articles from the configured news provider.

### Endpoint

```http
GET /news
```

### Query Parameters

| Parameter  | Required | Example      | Description   |
| ---------- | -------- | ------------ | ------------- |
| `category` | No       | `technology` | News category |
| `country`  | No       | `in`         | Country code  |
| `lang`     | No       | `en`         | Language      |

### Example

```http
GET /news?category=technology&country=in&lang=en
```

### Response

**200 OK**

```json
{
  "success": true,
  "data": {
    "totalArticles": 10,
    "articles": [
      {
        "title": "The Future of Node.js",
        "description": "Node.js continues to evolve...",
        "url": "https://example.com/article",
        "image": "https://example.com/image.jpg",
        "publishedAt": "2026-08-30T06:00:00.000Z",
        "source": {
          "name": "Example News",
          "url": "https://example.com"
        }
      }
    ]
  }
}
```

---

# 🔖 Bookmark APIs

All bookmark APIs require authentication.

### Authorization

```http
Authorization: Bearer <JWT_TOKEN>
```

---

## 6. Add Bookmark

Bookmarks an article for the authenticated user.

### Endpoint

```http
POST /bookmarks/:articleId
```

### Example

```http
POST /bookmarks/66abc123
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Response

**201 Created**

```json
{
  "success": true,
  "message": "Article bookmarked successfully",
  "data": {
    "_id": "77xyz456",
    "user": "66user123",
    "article": {
      "_id": "66abc123",
      "title": "The Future of Node.js",
      "category": "technology"
    },
    "createdAt": "2026-08-30T06:30:00.000Z"
  }
}
```

---

## 7. Remove Bookmark

Removes an article from the user's bookmarks.

### Endpoint

```http
DELETE /bookmarks/:articleId
```

### Example

```http
DELETE /bookmarks/66abc123
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Response

**200 OK**

```json
{
  "success": true,
  "message": "Bookmark removed successfully"
}
```

---

## 8. Get User Bookmarks

Returns all bookmarked articles for the authenticated user.

### Endpoint

```http
GET /bookmarks
```

### Query Parameters

| Parameter | Required | Default | Description       |
| --------- | -------- | ------: | ----------------- |
| `page`    | No       |     `1` | Page number       |
| `limit`   | No       |    `10` | Number of results |

### Example

```http
GET /bookmarks?page=1&limit=10
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Response

**200 OK**

```json
{
  "success": true,
  "data": [
    {
      "_id": "77xyz456",
      "article": {
        "_id": "66abc123",
        "title": "The Future of Node.js",
        "description": "Node.js continues to evolve...",
        "category": "technology",
        "url": "https://example.com/article"
      },
      "createdAt": "2026-08-30T06:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "totalPages": 1
  }
}
```

---

## 9. Check Bookmark

Checks whether a particular article is bookmarked by the authenticated user.

### Endpoint

```http
GET /bookmarks/:articleId
```

### Example

```http
GET /bookmarks/66abc123
```

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

### Response — Bookmarked

**200 OK**

```json
{
  "success": true,
  "data": {
    "bookmarked": true
  }
}
```

### Response — Not Bookmarked

```json
{
  "success": true,
  "data": {
    "bookmarked": false
  }
}
```

---

# ❤️ Health Check

## 10. API Health

Checks whether the API is running.

### Endpoint

```http
GET /health
```

### Authentication

Not required.

### Response

**200 OK**

```json
{
  "success": true,
  "message": "News Aggregator API is running"
}
```

---

# ❌ Error Responses

## 400 Bad Request

```json
{
  "success": false,
  "message": "Invalid request data"
}
```

---

## 401 Unauthorized

Returned when authentication is missing or the JWT is invalid/expired.

```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

---

## 404 Not Found

```json
{
  "success": false,
  "message": "Article not found"
}
```

---

## 409 Conflict

Returned when trying to bookmark an article that is already bookmarked.

```json
{
  "success": false,
  "message": "Article is already bookmarked"
}
```

---

## 500 Internal Server Error

```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

# 📋 API Summary

| Method   | Endpoint                | Auth | Description        |
| -------- | ----------------------- | ---- | ------------------ |
| `GET`    | `/health`               | ❌    | Health check       |
| `POST`   | `/auth/register`        | ❌    | Register user      |
| `POST`   | `/auth/login`           | ❌    | Login user         |
| `GET`    | `/users/profile`        | ✅    | Get profile        |
| `PUT`    | `/users/preferences`    | ✅    | Update preferences |
| `GET`    | `/news`                 | ✅    | Get news           |
| `POST`   | `/bookmarks/:articleId` | ✅    | Add bookmark       |
| `DELETE` | `/bookmarks/:articleId` | ✅    | Remove bookmark    |
| `GET`    | `/bookmarks`            | ✅    | Get bookmarks      |
| `GET`    | `/bookmarks/:articleId` | ✅    | Check bookmark     |
