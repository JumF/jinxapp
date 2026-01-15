import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Volume2, VolumeX, Radio } from 'lucide-react';
import { Howl } from 'howler';

const JINGLE_URL = '/jingle.mp3'; // Place your jingle.mp3 in the public folder
const STREAM_URL = 'https://streaming.jinxradio.nl/app'; // Updated stream URL to Jinx Radio

function App() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [status, setStatus] = useState('TAP TO START');

    const jingleRef = useRef(null);
    const streamRef = useRef(null);

    useEffect(() => {
        // Only initialize stream here. Jingles are created on-demand in handleStart.
        streamRef.current = new Howl({
            src: [STREAM_URL],
            html5: true,
            format: ['mp3', 'aac'],
            onplay: () => {
                setIsLoading(false);
                setStatus('LIVE STREAM');
            },
            onloaderror: (id, err) => {
                console.error('Stream load error:', err);
                setStatus('STREAM ERROR');
                setIsLoading(false);
            }
        });

        return () => {
            if (jingleRef.current) jingleRef.current.unload();
            if (streamRef.current) streamRef.current.unload();
        };
    }, []);

    const handleStart = () => {
        if (isPlaying) return;

        setIsPlaying(true);
        setStatus('LOADING...');

        // Randomly pick one of the 3 jingles
        const jingleNames = ['jingle1', 'jingle2', 'jingle3'];
        const randomName = jingleNames[Math.floor(Math.random() * jingleNames.length)];

        // Define paths clearly
        const paths = [
            `/${randomName}.m4a`,
            `/${randomName}.mp3`,
            `/${randomName}.mp4`
        ];

        console.log(`Attempting to play: ${randomName}`);

        if (jingleRef.current) jingleRef.current.unload();

        jingleRef.current = new Howl({
            src: paths,
            html5: true, // Better for direct file access
            format: ['m4a', 'mp3', 'mp4', 'aac'],
            onplay: () => {
                setIsLoading(true);
                // We keep the loading state but we don't block the stream
            },
            onend: () => {
                // Jingle finished, stream continues
                setIsLoading(false);
            },
            onloaderror: (id, err) => {
                console.error(`Error loading ${randomName}:`, err);
                setIsLoading(false);
            },
            onplayerror: (id, err) => {
                console.error(`Error playing ${randomName}:`, err);
                setIsLoading(false);
            }
        });

        jingleRef.current.play();
        startStream();
    };

    const startStream = () => {
        setStatus('CONNECTING TO STREAM...');
        streamRef.current.play();
    };

    const toggleStop = () => {
        jingleRef.current.stop();
        streamRef.current.stop();
        setIsPlaying(false);
        setIsLoading(false);
        setStatus('TAP TO START');
    };

    const toggleMute = () => {
        const nextMute = !isMuted;
        setIsMuted(nextMute);
        streamRef.current.mute(nextMute);
        jingleRef.current.mute(nextMute);
    };

    return (
        <div className={`app-container ${isLoading ? 'is-loading' : ''}`}>
            <div className="logo-container" onClick={handleStart}>
                <div className="spinner"></div>
                <div className="logo-inner">
                    <img src="/logo.png" alt="Jinx Radio" className={`logo-img ${isLoading ? 'spinning' : ''}`} />
                </div>
            </div>

            <div className="status-text">{status}</div>

            <div className="controls">
                {isPlaying ? (
                    <>
                        <button className="btn btn-mute" onClick={toggleMute}>
                            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                            {isMuted ? 'Unmute' : 'Mute'}
                        </button>
                        <button className="btn btn-stop" onClick={toggleStop}>
                            <Square size={20} fill="white" />
                            Stop
                        </button>
                    </>
                ) : (
                    <div className="status-text">Jinx Radio</div>
                )}
            </div>
        </div>
    );
}

export default App;
