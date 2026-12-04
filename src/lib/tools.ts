// Registry of every tool in the app. Add new tools here; the home screen renders from this list.

export type ToolStatus = 'live' | 'soon';

export type Tool = {
  id: string;
  title: string;
  description: string;
  status: ToolStatus;
  /** Expo Router path for live tools. */
  href?: string;
};

export type Category = {
  id: 'video' | 'audio' | 'image';
  title: string;
  blurb: string;
  accent: string;
  tools: Tool[];
};

export const CATEGORIES: Category[] = [
  {
    id: 'video',
    title: 'Video',
    blurb: 'Cut, key and clean up footage.',
    accent: '#22c55e',
    tools: [
      {
        id: 'green-screen',
        title: 'Green Screen',
        description: 'Remove a green/blue screen and drop in a new background — color, image, video or transparent.',
        status: 'live',
        href: '/video/green-screen',
      },
      { id: 'trim', title: 'Trim & Cut', description: 'Cut clips to length without re-uploading anywhere.', status: 'soon' },
      { id: 'captions', title: 'Auto Captions', description: 'Generate and burn in subtitles.', status: 'soon' },
      { id: 'resize', title: 'Reframe', description: 'Convert between 16:9, 9:16 and 1:1 for every platform.', status: 'soon' },
    ],
  },
  {
    id: 'audio',
    title: 'Voice & Audio',
    blurb: 'Make voices clear and levels consistent.',
    accent: '#38bdf8',
    tools: [
      { id: 'denoise', title: 'Noise Removal', description: 'Strip hum, hiss and room noise from voice tracks.', status: 'soon' },
      { id: 'normalize', title: 'Loudness Normalize', description: 'Hit consistent loudness targets for social and podcasts.', status: 'soon' },
    ],
  },
  {
    id: 'image',
    title: 'Image',
    blurb: 'Quick fixes for stills and thumbnails.',
    accent: '#f59e0b',
    tools: [
      { id: 'bg-remove', title: 'Background Removal', description: 'Cut out subjects from photos.', status: 'soon' },
      { id: 'thumbnail', title: 'Thumbnail Maker', description: 'Compose thumbnails at the right size for each platform.', status: 'soon' },
    ],
  },
];

/** Public URL of the deployed site, used by native builds to load web-based tools. */
export const SITE_URL = 'https://abdulrehman043.github.io/production-edits';
