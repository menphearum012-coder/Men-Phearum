/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
// @ts-ignore
import shaka from "shaka-player";

interface VideoPlayerProps {
  manifestUrl: string;
  licenseServerUrl?: string;
  poster?: string;
}

export default function VideoPlayer({ manifestUrl, licenseServerUrl, poster }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!videoRef.current) return;

    // Install polyfills
    shaka.polyfill.installAll();

    if (!shaka.Player.isBrowserSupported()) {
      console.error("Browser not supported for Shaka Player");
      return;
    }

    const player = new shaka.Player(videoRef.current);

    // Error handling
    player.addEventListener("error", (event: any) => {
      console.error("Shaka Player Error", event.detail);
    });

    // Configure DRM if license server is provided
    if (licenseServerUrl) {
      player.configure({
        drm: {
          servers: {
            "com.widevine.alpha": licenseServerUrl,
          },
        },
      });
    }

    // Load manifest
    player.load(manifestUrl).catch((error: any) => {
      console.error("Error loading manifest", error);
    });

    return () => {
      player.destroy();
    };
  }, [manifestUrl, licenseServerUrl]);

  return (
    <div ref={containerRef} className="relative aspect-video w-full bg-black rounded-xl overflow-hidden group">
      <video
        ref={videoRef}
        poster={poster}
        className="h-full w-full"
        controls
        playsInline
      />
      {/* Custom overlay could be added here */}
    </div>
  );
}
