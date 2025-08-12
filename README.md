# Agora Cloudflare Worker Token Server

A lightweight **Cloudflare Worker** for generating **Agora RTC tokens (007 format)** using Web Crypto API.  
Supports Publisher & Subscriber roles and returns JSON with token & expiration time.

---

## 🚀 Deployment

### 1. Install dependencies
```bash
npm install agora-token
```

### 2. Enable Node.js compatibility in Wrangler
```
{
  "name": "agora-token-worker",
  "main": "src/index.js",
  "compatibility_flags": ["nodejs_compat"], // this line
  "compatibility_date": "2024-06-14"
}
```

### 3. Deploy to Cloudflare
```bash
npx wrangler deploy
```

---
## API Endpoint
GET https://<your-worker-subdomain>.workers.dev/?channel={channel}&uid={uid}

## Example Response
```
{
  "token": "007eJxTYDjnPs/SrKz4+1bV9urfHgzsexnL9...",
  "expire_at": 1754975404,
  "now": 1754971804
}
```
