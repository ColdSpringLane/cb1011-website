# CB1011 Website

A standalone marketing and documentation website for the CB1011 intelligent ranch drone system.

## Tech Stack

- **Frontend:** React + TypeScript + Vite + Tailwind CSS
- **Backend:** Java `Server.java` (built-in HTTP server)
- **Domain:** `cb1011.com`

## Project Structure

```
cb1011-website/
├── dist/                 # Production build output
├── src/
│   ├── App.tsx           # Single-page website
│   ├── main.tsx          # React entry point
│   └── index.css         # Tailwind directives
├── Server.java           # Java static file server
├── index.html            # HTML template
├── package.json          # Node dependencies
├── tailwind.config.js    # Tailwind config
├── vite.config.ts        # Vite config
└── tsconfig.json         # TypeScript config
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the Vite dev server

```bash
npm run dev
```

Open http://localhost:5173

### 3. Build for production

```bash
npm run build
```

### 4. Serve with Java

```bash
javac Server.java
java Server
```

Open http://localhost:8081

## Deployment to cb1011.com

1. Build the site:
   ```bash
   npm run build
   ```
2. Upload the contents of `dist/` to your web host, **OR** run `Server.java` on a VPS and point `cb1011.com` to that server's IP.
3. Set `A` or `CNAME` DNS records for `cb1011.com` to your host.

## API Endpoints

- `GET /api/health` — server health check
- `GET /api/drone` — basic drone metadata

## Note

This website is intentionally separate from the React Native drone app project.
