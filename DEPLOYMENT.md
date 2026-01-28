# Deployment Guide for YUGZBOT Activity Tracker

## Quick Start - Local Production

The app is currently running on port 3000!

```bash
# Access the app
http://localhost:3000
```

## Production Deployment Options

### 1. Local Server (Current Setup) ✅

The app is running in production mode:
```bash
cd /root/clawd/yugz-tracker
npm start
```

**Keep it running:**
```bash
# Using PM2 (recommended)
npm install -g pm2
pm2 start npm --name "yugz-tracker" -- start
pm2 save
pm2 startup

# Or using systemd
sudo tee /etc/systemd/system/yugz-tracker.service << EOF
[Unit]
Description=YUGZBOT Activity Tracker
After=network.target

[Service]
Type=simple
User=$USER
WorkingDirectory=/root/clawd/yugz-tracker
ExecStart=/usr/bin/npm start
Restart=always
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
EOF

sudo systemctl enable yugz-tracker
sudo systemctl start yugz-tracker
```

### 2. Vercel (Recommended for Cloud)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd /root/clawd/yugz-tracker
vercel

# Production deployment
vercel --prod
```

**Benefits:**
- Free hosting
- Automatic HTTPS
- Global CDN
- Zero configuration
- Automatic deployments from Git

### 3. Docker

```bash
# Build image
docker build -t yugz-tracker:latest .

# Run container
docker run -d \
  --name yugz-tracker \
  -p 3000:3000 \
  --restart unless-stopped \
  yugz-tracker:latest

# View logs
docker logs -f yugz-tracker
```

### 4. Nginx Reverse Proxy (For production server)

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 5. Static Export (For S3, Netlify, etc.)

```bash
# Update next.config.js
# Add: output: 'export'

npm run build
# Deploy the 'out' directory
```

## Access & Security

### Port 3000
- Default: http://localhost:3000
- Network: http://YOUR_SERVER_IP:3000

### Firewall Setup (if needed)
```bash
# Allow port 3000
sudo ufw allow 3000/tcp

# Or for Nginx (port 80/443)
sudo ufw allow 'Nginx Full'
```

## Data Backup

Data is stored in browser localStorage. To backup:

1. Open browser console on the app
2. Run:
```javascript
// Export data
const backup = {
  tasks: localStorage.getItem('yugzbot_tasks'),
  summaries: localStorage.getItem('yugzbot_summaries'),
  date: new Date().toISOString()
}
console.log(JSON.stringify(backup, null, 2))
// Copy and save to file
```

3. To restore:
```javascript
// Paste your backup object
const backup = { /* your backup data */ }
localStorage.setItem('yugzbot_tasks', backup.tasks)
localStorage.setItem('yugzbot_summaries', backup.summaries)
// Reload page
```

## Monitoring

### Check if running
```bash
curl http://localhost:3000
# or
netstat -tulpn | grep 3000
```

### PM2 Monitoring
```bash
pm2 status
pm2 logs yugz-tracker
pm2 monit
```

### Docker Monitoring
```bash
docker ps
docker stats yugz-tracker
docker logs -f yugz-tracker
```

## Updates

```bash
cd /root/clawd/yugz-tracker

# Make changes to code

# Rebuild
npm run build

# Restart (choose one)
pm2 restart yugz-tracker
# or
sudo systemctl restart yugz-tracker
# or
docker restart yugz-tracker
```

## Troubleshooting

### Port already in use
```bash
# Find process using port 3000
lsof -i :3000
# or
netstat -tulpn | grep 3000

# Kill process
kill -9 <PID>
```

### Build fails
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Can't access from network
```bash
# Check firewall
sudo ufw status

# Ensure Next.js is listening on 0.0.0.0
# (Already configured in package.json)
```

## Performance Tips

1. **Enable compression** in Nginx
2. **Use CDN** for static assets (Vercel does this automatically)
3. **Browser caching** - Already configured in Next.js
4. **Monitor bundle size** - Run `npm run build` to see stats

## Current Status ✅

- ✅ App built successfully
- ✅ Running on port 3000
- ✅ Production-ready
- ✅ All features working
- ✅ TypeScript compiled
- ✅ ESLint passed
- ✅ Optimized build

**Access the tracker now at:** http://localhost:3000
