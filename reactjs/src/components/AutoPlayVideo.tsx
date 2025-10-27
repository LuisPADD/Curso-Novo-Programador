import React, { useEffect, useRef } from 'react';

interface AutoPlayVideoProps {
    src: string;
    width?: string;
    style?: React.CSSProperties;
}
export const AutoPlayVideo: React.FC<AutoPlayVideoProps> = ({
    src,
    width = "100%",
    style,
}) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);


    useEffect(() => {
        const videoElement = videoRef.current;
        if (!videoElement) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        videoElement.play();
                    } else {
                        videoElement.pause();
                    }
                });
            },
            { threshold: 0.5 }
        );

        observer.observe(videoElement);
        return () => observer.disconnect();
    }, []);

    return (
        <video
            ref={videoRef}
            src={src}
            muted
            playsInline
            preload="auto"
            width={width}
            style={{
                position: 'relative',
                zIndex: 1,
                borderRadius: '20px',
                margin: '0 auto',
                display: 'block'
            }}
        />
    );
};