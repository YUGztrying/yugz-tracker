# YUGZBOT Activity Tracker 🤖

A production-ready, real-time Kanban dashboard for monitoring YUGZBOT's tasks and progress.

## Features ✨

- **Kanban Board** - Visual task management with 4 columns:
  - 📋 To Do
  - ⚡ In Progress
  - 🚫 Blocked
  - ✅ Completed

- **Task Management**
  - Drag & drop tasks between columns
  - Priority levels (Low/Medium/High)
  - Task tags for organization
  - Blocker tracking with reasons
  - Edit and delete tasks
  - Real-time statistics

- **Daily Summaries**
  - Track daily accomplishments
  - View history of previous summaries
  - Easy editing interface

- **Clean Design**
  - Modern dark theme
  - Gradient accents
  - Smooth animations
  - Responsive layout

- **Persistent Storage**
  - Auto-saves every 30 seconds
  - Uses localStorage for data persistence
  - No backend required

## Getting Started 🚀

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Development

Open [http://localhost:3000](http://localhost:3000) in your browser.

The app will auto-save your tasks and summaries every 30 seconds, and also saves when you make changes.

## Usage 📖

### Adding Tasks

1. Click **"+ Add Task"** button
2. Enter task title and description
3. Task appears in the "To Do" column

### Moving Tasks

- **Drag & Drop**: Click and drag tasks between columns
- Tasks automatically save their new status

### Editing Tasks

1. Hover over a task card
2. Click the ✏️ edit icon
3. Update title, description, priority, tags, or blocker reason
4. Click "Save Changes"

### Adding Daily Summary

1. Click **"Add Today's Summary"** or **"Edit Today"**
2. Write a summary of the day's work
3. Click **"Save Summary"**

Previous summaries are automatically shown below.

## Tech Stack 🛠

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Date Handling**: date-fns
- **Storage**: Browser localStorage

## Production Deployment 🌐

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: Docker

```bash
# Build
docker build -t yugz-tracker .

# Run
docker run -p 3000:3000 yugz-tracker
```

### Option 3: Static Export

```bash
# Add to next.config.js:
# output: 'export'

npm run build
# Deploy the 'out' directory to any static host
```

## Data Persistence 💾

Data is stored in browser localStorage:
- `yugzbot_tasks` - All tasks
- `yugzbot_summaries` - Daily summaries

To backup data, export from browser dev tools:
```javascript
// In browser console
console.log(localStorage.getItem('yugzbot_tasks'))
console.log(localStorage.getItem('yugzbot_summaries'))
```

## Browser Support 🌐

- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with localStorage support

## License 📄

MIT

## Support 💬

For issues or questions, check the code or modify as needed!
