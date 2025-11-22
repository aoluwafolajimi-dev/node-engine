# Folarecap - Express Server

## Overview
A simple Express.js web server application running on Node.js. This project provides a basic web server with a welcome page.

## Project Structure
```
.
├── index.js           # Main Express server file
├── package.json       # Node.js dependencies and scripts
├── package-lock.json  # Locked dependency versions
└── .gitignore        # Git ignore rules
```

## Setup
- **Language**: Node.js 20
- **Framework**: Express.js v5.1.0
- **Dev Tool**: Nodemon v3.1.11

## Running the Application
- **Development**: The server runs on port 5000 bound to 0.0.0.0
- **Start Command**: `npm start` (uses node directly)
- **Dev Command**: `npm run dev` (uses nodemon for auto-reload)

## Deployment
- **Type**: Autoscale deployment
- **Command**: `node index.js`
- **Port**: 5000

## Recent Changes
- **2025-11-22**: Initial project setup in Replit environment
  - Created Express server with basic welcome page
  - Configured workflow for webview on port 5000
  - Set up deployment configuration for autoscale
  - Added .gitignore for Node.js projects
