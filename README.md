# 🎥 AdLingo — AI-Powered Multilingual Video Ad Generator  
*48-Hour Hackathon Project*

AdLingo is an AI-driven tool that transforms a user’s recorded voice into a complete **video advertisement**, translated into any supported language, paired with matching stock footage, and rendered inside an in-browser video player (Remotion).

This project is built under strict time constraints for a 48-hour hackathon and is still in active development — but the **core end-to-end prototype works**.

---

## 🚀 Features (Current Progress)

### ✔ Voice Recording (Client)
- Browser-based audio recording using `MediaRecorder`.
- Audio Blob sent to backend via multipart/form-data.

### ✔ Target Language Selection
- Multi-language selection (Spanish, French, Hindi).
- `react-i18next` integration for future full-UI localization.

### ✔ Backend Serverless API (Vercel Functions)
The `/api/generate` endpoint supports:
- Multipart form parsing using **formidable**
- Whisper transcription (with fallback)
- Lingo.dev translation (with fallback)
- Pexels stock video search (with fallback)
- Guaranteed success responses (never breaks the UI even if APIs fail)
- CORS enabled for smooth local dev between Vite (5173) & Vercel dev (3000)

### ✔ Frontend Integration
- “Generate Ad” triggers a full backend → Remotion pipeline.
- Well-handled loading, error, and success states.
- Fallback text ensures demo reliability.

### ✔ Video Rendering Pipeline (Remotion)
- Vertical 1080×1920 video composition.
- Multiple dynamic scenes using stock footage.
- Text overlays & fade animation.
- Fully working in-browser preview using `@remotion/player`.

### ✔ Working Prototype Demo
End-to-end flow now works:
1. Record audio  
2. Select target language  
3. Generate  
4. Get translated script + video URLs  
5. Preview fully generated ad using Remotion  

Even if AI APIs fail, fallback logic guarantees output.

---

## 🧱 Tech Stack

### **Frontend**
- React (Vite)
- Mantine UI
- Framer Motion
- Remotion Player
- react-i18next

### **Backend**
- Vercel Serverless Functions
- Formidable (multipart parsing)
- OpenAI (Whisper)
- Lingo.dev SDK
- Pexels SDK

### **Video**
- Remotion (OffthreadVideo, Sequence, etc.)

### **AI Services**
- Whisper v1 (audio → text)
- Lingo.dev (text → translation)
- Pexels Video Search

---

## 🔧 Local Development

```bash
npm install
npm run dev        # Runs Vite frontend on http://localhost:5173
npx vercel dev     # Runs backend + static build on http://localhost:3000
