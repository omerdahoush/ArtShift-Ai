export interface ArtStyle {
  id: string;
  name: string;
  description: string;
  promptModifier: string;
  previewColor: string;
  iconName: string;
}

export interface GeneratedImage {
  originalUrl: string;
  generatedUrl: string | null;
  style: ArtStyle;
  timestamp: number;
}

export type LoadingState = 'idle' | 'uploading' | 'processing' | 'success' | 'error';
