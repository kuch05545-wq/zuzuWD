export const mockDramas = [
  {
    id: '1',
    title: 'The Billionaire\'s Secret Heir',
    genres: ['Romance', 'Drama'],
    views: '2.4M',
    posterUrl: 'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=800&auto=format&fit=crop',
    episodes: 45,
    isVip: true,
  },
  {
    id: '2',
    title: 'Reborn for Revenge',
    genres: ['Thriller', 'Revenge'],
    views: '1.8M',
    posterUrl: 'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=800&auto=format&fit=crop',
    episodes: 30,
    isVip: false,
  },
  {
    id: '3',
    title: 'Trapped in the CEO\'s Web',
    genres: ['Romance', 'Alpha'],
    views: '3.1M',
    posterUrl: 'https://images.unsplash.com/photo-1542282811-943ef1a977c3?q=80&w=800&auto=format&fit=crop',
    episodes: 60,
    isVip: true,
  },
  {
    id: '4',
    title: 'Whispers of the Past',
    genres: ['Mystery', 'Suspense'],
    views: '900K',
    posterUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    episodes: 20,
    isVip: false,
  },
];

export const mockEpisodes = [
  {
    id: 'e1',
    dramaId: '1',
    episodeNumber: 1,
    title: 'The Unseen Contract',
    videoUrl: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4',
    likes: '45K',
    comments: '1.2K',
    isLocked: false,
  },
  {
    id: 'e2',
    dramaId: '1',
    episodeNumber: 2,
    title: 'A Dangerous Game',
    videoUrl: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4',
    likes: '40K',
    comments: '900',
    isLocked: true,
  }
];
