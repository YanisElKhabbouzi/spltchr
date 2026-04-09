'use client';

import '@videojs/react/video/skin.css';
import { createPlayer, videoFeatures } from '@videojs/react';
import { VideoSkin, Video } from '@videojs/react/video';

const Player = createPlayer({ features: videoFeatures });

export default function MyPlayer() {
	return (
		<Player.Provider>
			<VideoSkin>
				<Video src="/video/v1.mp4" playsInline />
				<Video src="/video/v2.mp4" playsInline />
				<Video src="/video/v3.mp4" playsInline />
				<Video src="/video/v4.mp4" playsInline />
			</VideoSkin>
		</Player.Provider>
	);
}
