# OmniGen AI

A Multi-Modal AI Platform for Text, Image, and Audio Generation with Secure User Authentication

---

# Overview

OmniGen AI is a modern AI-powered web application that enables users to generate text content, AI-generated images, and audio output from a single, secure platform.

The application integrates multiple AI technologies into a unified interface protected by a robust authentication system. Users can generate blogs, essays, stories, resumes, social media content, images, and speech while enjoying a seamless and secure experience.

The project demonstrates the practical implementation of Generative AI APIs using a modern React-based frontend architecture along with authentication, route protection, and session persistence.

---

# Key Features

* Secure User Authentication (Login / Signup)
* Protected Routes
* Client-Side Session Persistence
* Multi-Modal AI Platform
* AI Text Generation
* AI Image Generation
* AI Voice Generation
* Download Generated Images
* Copy Generated Content
* History Tracking
* Dashboard Analytics
* Responsive User Interface
* Dark / Light Theme Switching
* Modern React Architecture

---

# Features

## Authentication & Security

OmniGen AI implements a secure frontend authentication workflow.

### Capabilities

* User Registration (Signup)
* User Login
* Protected Routes
* Session Persistence
* Authentication-Based Redirection

### Security Flow

* Private routes are protected using route guards.
* Session information is stored using browser Local Storage.
* Unauthenticated users are redirected to login pages.
* Authenticated users can securely access all AI-powered modules.

---

## Text Generation Suite

Generate high-quality content using Google Gemini AI.

### Available Tools

* Blog Writer
* Essay Writer
* Story Creator
* Resume Builder
* Instagram Caption Generator
* LinkedIn Post Generator

**Note:** All text-generation tools are integrated within **TextSuite.jsx**.

### Powered By

* Google Gemini API

---

## Image Generation

Generate AI-created images from text prompts.

### Capabilities

* Text-to-Image Generation
* Custom Image Prompts
* AI-Powered Image Creation
* Image Preview
* Image Download

### Powered By

* Hugging Face Inference API
* FLUX.1 Schnell Model

---

## Audio Generation

Convert text into speech using browser-based speech synthesis.

### Capabilities

* Text-to-Speech Conversion
* Real-Time Voice Generation
* Natural Audio Playback

### Powered By

* Web Speech API
* SpeechSynthesisUtterance

---

## Dashboard Analytics

Provides real-time statistics about application usage.

### Tracks

* Total Prompts
* Text Generated
* Images Created
* Audio Produced
* Recent Activity

---

## History Management

Stores user-generated content locally.

### Features

* View Generation History
* Track Previous Prompts
* Review Generated Content
* Clear History

### Storage Technology

* Browser Local Storage

---

## Theme Management

Provides a customizable visual experience.

### Features

* Dark Mode
* Light Mode
* Persistent Theme Selection
* Responsive Design Compatibility

---

# System Architecture

```text
┌───────────────────────┐
│      Auth Flow        │
│ (Login/Signup/State)  │
└──────────┬────────────┘
           │
           ▼
┌───────────────────────┐
│      User Interface   │
│    (React Router)     │
└──────────┬────────────┘
           │
    ┌──────┴──────┐
    │             │
    ▼             ▼

Google Gemini     Hugging Face
Text API          Image API

    │             │
    ▼             ▼

Text Output      Image Output

           │
           ▼

Web Speech API

           │
           ▼

Audio Output

           │
           ▼

Local Storage
(Session & History)
```

---

# Technology Stack

## Frontend

| Technology        | Purpose                                |
| ----------------- | -------------------------------------- |
| React.js          | User Interface Development             |
| Vite              | Development Environment & Build Tool   |
| Tailwind CSS      | Responsive Styling                     |
| React Router DOM  | Navigation & Route Management          |
| JavaScript (ES6+) | Application Logic                      |
| Local Storage API | Session Persistence & State Management |

---

## Artificial Intelligence Services

### Google Gemini API

#### Used For

* Blog Generation
* Essay Writing
* Story Creation
* Resume Building
* Instagram Captions
* LinkedIn Posts

#### Purpose

Provides advanced Large Language Model (LLM) capabilities for generating high-quality text content.

---

### Hugging Face Inference API

#### Used For

* AI Image Generation

#### Model Used

FLUX.1 Schnell

#### Purpose

Converts text prompts into AI-generated images.

---

### Web Speech API

#### Used For

* Text-to-Speech Conversion

#### Purpose

Transforms text content into spoken audio directly within the browser.

---

## Storage

### Browser Local Storage

#### Used For

* User Session Persistence
* Authentication State
* Saving Generation History
* Dashboard Statistics

#### Benefits

* Lightweight
* Fast Retrieval
* No External Database Required

---

# Project Structure

```text
omnigen-ai
│
├── public
│
├── src
│   │
│   ├── assets
│   │
│   ├── components
│   │   └── Sidebar.jsx
│   │
│   ├── context
│   │   └── ThemeContext.jsx
│   │
│   ├── layouts
│   │   └── MainLayout.jsx
│   │
│   ├── pages
│   │   ├── AudioSuite.jsx
│   │   ├── Dashboard.jsx
│   │   ├── HistoryPage.jsx
│   │   ├── ImageSuite.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── TextSuite.jsx
│   │
│   ├── routes
│   │
│   ├── services
│   │   ├── gemini.js
│   │   └── huggingface.js
│   │
│   ├── utils
│   │   └── history.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

# Installation Guide

## Prerequisites

Install:

* Node.js (v18 or later)
* npm

Verify installation:

```bash
node -v
npm -v
```

---

## Clone Repository

```bash
git clone <repository-url>
```

---

## Navigate to Project Folder

```bash
cd omnigen-ai
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create a file named:

```text
.env
```

Add the following variables:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_HF_TOKEN=your_huggingface_token
```

---

## Start Development Server

```bash
npm run dev
```

Application URL:

```text
http://localhost:5173
```

---

# Workflow

## Authentication Workflow

```text
User Login / Signup
          ↓
 Authentication Check
          ↓
 Session Stored
    (Local Storage)
          ↓
 Protected Routes
          ↓
 Dashboard Access
```

---

## Text Generation Workflow

```text
User Input
     ↓
TextSuite
     ↓
Gemini API
     ↓
Generated Content
     ↓
Display Result
     ↓
Save History
```

---

## Image Generation Workflow

```text
User Prompt
     ↓
ImageSuite
     ↓
Hugging Face API
     ↓
FLUX Model
     ↓
Generated Image
     ↓
Download / Save
```

---

## Audio Generation Workflow

```text
Text Input
     ↓
AudioSuite
     ↓
SpeechSynthesisUtterance
     ↓
Web Speech API
     ↓
Voice Output
```

---

# Screenshots

## Login Page

Secure authentication for user access.

## Dashboard

Displays platform statistics, activity tracking, and AI usage analytics.

## Text Generation Suite

Generate blogs, essays, stories, resumes, and social media content using Google Gemini AI.

## Image Generation

Generate AI-powered images from text prompts using Hugging Face FLUX.

## Audio Generation

Convert text into speech using browser speech synthesis.

## History Management

View, manage, and review previously generated content.

---

# Future Enhancements

* Backend Authentication API Integration
* Node.js Backend Development
* Cloud Database Integration
* Firebase Authentication
* Supabase Integration
* PDF Export Functionality
* Voice Selection Options
* Multi-Language Support
* User Accounts & Profiles
* Cloud Storage Integration
* AI Chat Assistant Module

---

# Educational Objectives

This project demonstrates:

* Stateful Authentication
* Protected Route Implementation
* Session Persistence
* API Integration
* React Component Architecture
* State Management with React Hooks
* Client-Side Storage
* AI Service Consumption
* Modern Frontend Development
* Multi-Modal AI Applications
* Responsive UI Design
* Theme Management
* Frontend Security Concepts

---

# Author

**Sai Harini**

B.Tech Project

**OmniGen AI – Multi-Modal AI Platform**
