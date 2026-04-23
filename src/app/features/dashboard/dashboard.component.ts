import { Component, computed, signal } from '@angular/core';

export type MediaStatus = 'watching' | 'completed' | 'plan-to-watch';
export type MediaType = 'Movie' | 'Series' | 'Anime' | 'Documentary';
export type FilterValue = 'all' | MediaStatus;

export interface MediaItem {
  id: number;
  title: string;
  type: MediaType;
  status: MediaStatus;
  rating: number;
  genre: string;
  year: number;
  accentColor: string;
  watchedEpisodes?: number;
  totalEpisodes?: number;
  note?: string;
}

interface Stat {
  label: string;
  value: number;
  icon: string;
  color: string;
}

interface Filter {
  label: string;
  value: FilterValue;
}

const MOCK_MEDIA: MediaItem[] = [
  {
    id: 1,
    title: 'Dune: Part Two',
    type: 'Movie',
    status: 'completed',
    rating: 9,
    genre: 'Sci-Fi',
    year: 2024,
    accentColor: '#d4a853',
  },
  {
    id: 2,
    title: 'The Last of Us',
    type: 'Series',
    status: 'watching',
    rating: 9,
    genre: 'Drama',
    year: 2023,
    accentColor: '#5c8a3c',
    watchedEpisodes: 6,
    totalEpisodes: 9,
    note: 'Episode 6 was an absolute masterpiece — pure emotional storytelling.',
  },
  {
    id: 3,
    title: 'Oppenheimer',
    type: 'Movie',
    status: 'completed',
    rating: 8,
    genre: 'Biographical',
    year: 2023,
    accentColor: '#c75c2e',
  },
  {
    id: 4,
    title: 'Attack on Titan: Final',
    type: 'Anime',
    status: 'watching',
    rating: 10,
    genre: 'Action',
    year: 2023,
    accentColor: '#8c4a2f',
    watchedEpisodes: 20,
    totalEpisodes: 28,
  },
  {
    id: 5,
    title: 'Severance',
    type: 'Series',
    status: 'plan-to-watch',
    rating: 0,
    genre: 'Thriller',
    year: 2022,
    accentColor: '#2e6b8c',
  },
  {
    id: 6,
    title: 'Poor Things',
    type: 'Movie',
    status: 'plan-to-watch',
    rating: 0,
    genre: 'Drama',
    year: 2023,
    accentColor: '#7c4d9a',
  },
  {
    id: 7,
    title: 'Shōgun',
    type: 'Series',
    status: 'completed',
    rating: 9,
    genre: 'Historical',
    year: 2024,
    accentColor: '#8b1a1a',
  },
  {
    id: 8,
    title: 'Alien: Romulus',
    type: 'Movie',
    status: 'plan-to-watch',
    rating: 0,
    genre: 'Horror',
    year: 2024,
    accentColor: '#3a6b4e',
  },
  {
    id: 9,
    title: 'Fallout',
    type: 'Series',
    status: 'completed',
    rating: 9,
    genre: 'Sci-Fi',
    year: 2024,
    accentColor: '#7a6b2e',
  },
  {
    id: 10,
    title: 'Arcane Season 2',
    type: 'Anime',
    status: 'plan-to-watch',
    rating: 0,
    genre: 'Fantasy',
    year: 2024,
    accentColor: '#4a2e8c',
  },
];

const TYPE_ICONS: Record<MediaType, string> = {
  Movie: '🎬',
  Series: '📺',
  Anime: '⚡',
  Documentary: '🎥',
};

const STATUS_LABELS: Record<MediaStatus, string> = {
  watching: 'Watching',
  completed: 'Completed',
  'plan-to-watch': 'Plan to Watch',
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  private readonly allMedia = signal<MediaItem[]>(MOCK_MEDIA);

  readonly activeFilter = signal<FilterValue>('all');

  readonly filters: Filter[] = [
    { label: 'All', value: 'all' },
    { label: 'Plan to Watch', value: 'plan-to-watch' },
    { label: 'Watching', value: 'watching' },
    { label: 'Completed', value: 'completed' },
  ];

  readonly stats = computed<Stat[]>(() => {
    const items = this.allMedia();
    return [
      { label: 'Total Titles', value: items.length, icon: '🎬', color: '#6c63ff' },
      {
        label: 'Watching Now',
        value: items.filter((i) => i.status === 'watching').length,
        icon: '▶',
        color: '#ffd86e',
      },
      {
        label: 'Completed',
        value: items.filter((i) => i.status === 'completed').length,
        icon: '✓',
        color: '#00d4aa',
      },
      {
        label: 'Plan to Watch',
        value: items.filter((i) => i.status === 'plan-to-watch').length,
        icon: '+',
        color: '#ff6b9d',
      },
    ];
  });

  readonly featuredItem = computed(
    () => this.allMedia().find((i) => i.status === 'watching') ?? null,
  );

  readonly filteredItems = computed(() => {
    const filter = this.activeFilter();
    const items = this.allMedia();
    return filter === 'all' ? items : items.filter((i) => i.status === filter);
  });

  setFilter(value: FilterValue): void {
    this.activeFilter.set(value);
  }

  getProgress(item: MediaItem): number {
    if (!item.watchedEpisodes || !item.totalEpisodes) return 0;
    return Math.round((item.watchedEpisodes / item.totalEpisodes) * 100);
  }

  getPosterIcon(type: MediaType): string {
    return TYPE_ICONS[type];
  }

  getStatusLabel(status: MediaStatus): string {
    return STATUS_LABELS[status];
  }
}
