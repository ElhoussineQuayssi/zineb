export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  sentiment_score: number;
  is_private: boolean;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface DiaryStar {
  id: string;
  entry_id: string;
  x_position: number;
  y_position: number;
  brightness: number;
  constellation_group: string | null;
  created_at: string;
}

export interface StarConnection {
  id: string;
  star1_id: string;
  star2_id: string;
  connection_type: 'date' | 'theme' | 'emotion' | 'related';
  created_at: string;
}

export interface StarMapCamera {
  x: number;
  y: number;
  zoom: number;
}

export interface StarMapState {
  stars: DiaryStar[];
  connections: StarConnection[];
  entries: DiaryEntry[];
  camera: StarMapCamera;
  selectedStar: string | null;
  isEditing: boolean;
  editorMode: 'create' | 'edit' | 'view';
  isLoading: boolean;
  error: string | null;
}

export interface StarMapActions {
  addStar: (entry: DiaryEntry) => void;
  zoomToStar: (starId: string) => void;
  createConnection: (star1: string, star2: string) => void;
  updateDiaryEntry: (id: string, data: Partial<DiaryEntry>) => Promise<void>;
  deleteDiaryEntry: (id: string) => Promise<void>;
  setSelectedStar: (starId: string | null) => void;
  setEditorMode: (mode: 'create' | 'edit' | 'view') => void;
  setIsEditing: (isEditing: boolean) => void;
  setCamera: (camera: StarMapCamera) => void;
  loadDiaryData: (spaceId: string) => Promise<void>;
  createDiaryEntry: (data: Omit<DiaryEntry, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
}

export type DiaryStore = StarMapState & StarMapActions;

export interface StarProps {
  star: DiaryStar;
  entry: DiaryEntry;
  isSelected: boolean;
  isHovered: boolean;
  onClick: () => void;
  onHover: () => void;
  onLeave: () => void;
  camera: StarMapCamera;
}

export interface ConstellationLine {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  type: string;
  isHovered: boolean;
}

export interface DiaryEditorProps {
  entry?: DiaryEntry;
  onSave: (data: Omit<DiaryEntry, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

export interface DiaryModalProps {
  entry: DiaryEntry;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isOwner: boolean;
}

export interface StarControlsProps {
  onFilter: (group: string | null) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  currentFilter: string | null;
  camera: StarMapCamera;
}