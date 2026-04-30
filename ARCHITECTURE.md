# Cinematic Video Streaming Platform Architecture

## 1. Tech Stack
- **Frontend**: React 18 (Vite), Tailwind CSS, Framer Motion (for animations), Shaka Player (for HLS/DASH/DRM).
- **Backend**: Node.js with Express v4 (running with tsx).
- **Database & Auth**: Firebase Firestore & Firebase Authentication.
- **Storage**: Google Cloud Storage (GCS) for video segments and assets.
- **CDN**: Google Cloud CDN for edge delivery.
- **Transcoding**: Google Cloud Transcoder API (to convert raw MP4 to HLS/DASH).

## 2. System Architecture Flow

[Content Source] -> [GCS Ingest Bucket]
       |
[GC Transcoder API] -> (Transcodes to Multi-bitrate HLS/DASH + Widevine/FairPlay Encryption)
       |
[GCS Delivery Bucket] <- [Cloud CDN Cache]
       |
[Express API] -> (Provides manifest URLs & Metadata)
       |
[Client (Shaka Player)] -> (Fetches DASH/HLS segments from CDN)

## 3. Scalability Strategy
- **Edge Delivery**: Using CDN to minimize latency for video chunks.
- **Adaptive Bitrate (ABR)**: Manifests (.mpd/.m3u8) allow the player to switch quality based on network conditions.
- **DRM**: Using Widevine (Android/Chrome) and FairPlay (iOS/Safari) via the Transcoder API integration.
