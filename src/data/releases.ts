export interface StreamingLink {
  name: string;
  icon: string;
  url: string;
}

export interface Track {
  title: string;
  /** Per-track streaming links, used while a release is rolling out track by track. */
  links?: StreamingLink[];
  comingSoon?: boolean;
}

export interface Release {
  id: string;
  title: string;
  kind: 'Album' | 'EP';
  badge?: string;
  cover: string;
  /** SoundCloud URL (permalink or api.soundcloud.com URL) used by the embedded widget. */
  soundcloudUrl: string;
  playerTitle: string;
  /** Release-level streaming links. Empty while tracks are being released one by one. */
  links: StreamingLink[];
  tracks: Track[];
}

const ICONS = {
  spotify: '/img/social/spotify.svg',
  appleMusic: '/img/social/apple-music.svg',
  amazonMusic: '/img/social/amazon-logo.svg',
  deezer: '/img/social/deezer.svg',
  tidal: '/img/social/tidal-logo.svg',
};

const innerLight: Release = {
  id: 'inner-light',
  title: 'Inner Light',
  kind: 'EP',
  badge: 'New EP',
  cover: '/img/coverart/inner-light.jpg',
  soundcloudUrl: 'https://soundcloud.com/dreameyesmusic/sets/inner-light',
  playerTitle: 'Inner Light — EP',
  links: [],
  tracks: [
    {
      title: 'Surprise',
      links: [
        {name: 'Spotify', icon: ICONS.spotify, url: 'https://open.spotify.com/track/6cbhCdfJTglzsyryLBw2ou'},
        {name: 'Apple Music', icon: ICONS.appleMusic, url: 'https://music.apple.com/us/album/surprise-single/6842896172'},
        {name: 'Amazon Music', icon: ICONS.amazonMusic, url: 'https://music.amazon.com/albums/B0HTQ5ZZYT?trackAsin=B0HTPNVGNT'},
        {name: 'Tidal', icon: ICONS.tidal, url: 'https://listen.tidal.com/track/584631201'},
      ],
    },
    {title: 'Tonight', comingSoon: true},
    {title: 'Heartbeat', comingSoon: true},
    {title: 'Lady Sunflower', comingSoon: true},
    {title: 'Mister G', comingSoon: true},
    {title: 'Beyond opposing extremes', comingSoon: true},
  ],
};

const cupidsBow: Release = {
  id: 'cupids-bow',
  title: 'Cupid\'s bow',
  kind: 'Album',
  cover: '/img/coverart/cupids-bow.jpg',
  soundcloudUrl: 'https://api.soundcloud.com/playlists/1970769612',
  playerTitle: 'Cupid\'s bow — full album',
  links: [
    {name: 'Spotify', icon: ICONS.spotify, url: 'https://open.spotify.com/album/1lLcviN7Ds8NVHzjktgNJV?si=Z0nZ6BAaQqe2bRZGzuBAyA'},
    {name: 'Apple Music', icon: ICONS.appleMusic, url: 'https://music.apple.com/us/album/cupids-bow/1799389188'},
    {name: 'Amazon Music', icon: ICONS.amazonMusic, url: 'https://music.amazon.com/albums/B0DYY9D2YQ'},
    {name: 'Deezer', icon: ICONS.deezer, url: 'https://www.deezer.com/en/album/720654991'},
    {name: 'Tidal', icon: ICONS.tidal, url: 'https://listen.tidal.com/album/421223480'},
  ],
  tracks: [
    'After the Storm',
    'Emperor of China',
    '12-string',
    'Hide Away',
    'Love is all I need',
    'Dream Eyes',
    'Don\'t let the demons get through',
    'Jimmy Guitar',
    'Judgement on strike',
    'The Journey',
    'Think of me once',
    'Wandering Soul',
  ].map(title => ({title})),
};

/** Newest first. */
export const RELEASES: Release[] = [innerLight, cupidsBow];

export function findRelease(id: string): Release {
  const release = RELEASES.find(r => r.id === id);
  if (!release) {
    throw new Error(`Unknown release: ${id}`);
  }
  return release;
}
