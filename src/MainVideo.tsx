import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const cardSpring = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16, stiffness: 110 } });
  const progress = interpolate(frame, [0, durationInFrames], [0, 100], { extrapolateRight: 'clamp' });
  const glowRotate = interpolate(frame, [0, durationInFrames], [0, 360]);

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 35%, #172554 0%, #090D16 62%, #04070D 100%)',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        color: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        padding: width > height ? 96 : 64
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 680,
          height: 680,
          borderRadius: '50%',
          border: '2px solid rgba(56, 189, 248, 0.22)',
          transform: `rotate(${glowRotate}deg)`
        }}
      />

      <div
        style={{
          transform: `scale(${interpolate(titleSpring, [0, 1], [0.84, 1])})`,
          opacity: titleSpring,
          textAlign: 'center',
          maxWidth: 1280
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '10px 24px',
            borderRadius: 999,
            background: 'rgba(56, 189, 248, 0.16)',
            border: '1px solid rgba(56, 189, 248, 0.48)',
            color: '#38BDF8',
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 1.5,
            marginBottom: 28
          }}
        >
          NH ANTIGRAVITY • REMOTION CLOUD RENDER
        </div>
        <h1 style={{ fontSize: width > height ? 88 : 66, fontWeight: 900, margin: 0, lineHeight: 1.08 }}>
          Studio Motion Graphics
        </h1>
        <p style={{ fontSize: 32, color: '#94A3B8', marginTop: 22 }}>
          Rendered in Full HD (1920x1080 @ 30fps) directly from Android
        </p>
      </div>

      <div
        style={{
          marginTop: 52,
          padding: '24px 36px',
          borderRadius: 24,
          background: 'rgba(15, 23, 42, 0.82)',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          transform: `translateY(${interpolate(cardSpring, [0, 1], [40, 0])}px)`,
          opacity: cardSpring,
          fontSize: 28,
          color: '#E2E8F0'
        }}
      >
        Edit <b>src/MainVideo.tsx</b> with AI Chat → Tap Cloud Render → Download MP4
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 42,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 22,
          color: '#64748B'
        }}
      >
        <span>Powered by NH Developer</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 8,
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #38BDF8, #4285F4, #8B5CF6)'
        }}
      />
    </AbsoluteFill>
  );
};