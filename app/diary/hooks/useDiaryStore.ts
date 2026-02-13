import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { DiaryEntry, DiaryStar, StarConnection, StarMapCamera, StarMapState, StarMapActions } from '../types';
import { supabase } from '@/lib/supabase';

const initialState: StarMapState = {
  stars: [],
  connections: [],
  entries: [],
  camera: { x: 0, y: 0, zoom: 1 },
  selectedStar: null,
  isEditing: false,
  editorMode: 'view',
  isLoading: false,
  error: null,
};

export const useDiaryStore = create(
  subscribeWithSelector<StarMapState & StarMapActions>((set, get) => ({
    ...initialState,

    addStar: (entry: DiaryEntry) => {
      // Generate random position for new star
      const x = Math.random() * 80 + 10; // 10-90% to keep away from edges
      const y = Math.random() * 80 + 10;
      const brightness = Math.max(0.5, Math.min(2.0, entry.content.length / 1000 + 0.5));
      
      const newStar: DiaryStar = {
        id: crypto.randomUUID(),
        entry_id: entry.id,
        x_position: x,
        y_position: y,
        brightness: brightness,
        constellation_group: new Date(entry.created_at).getFullYear().toString(),
        created_at: new Date().toISOString(),
      };

      set((state) => ({
        stars: [...state.stars, newStar],
        entries: [...state.entries, entry],
      }));
    },

    zoomToStar: (starId: string) => {
      const { stars } = get();
      const star = stars.find(s => s.id === starId);
      if (!star) return;

      // Calculate target camera position to center the star
      const targetX = (star.x_position - 50) * -1; // Invert for camera movement
      const targetY = (star.y_position - 50) * -1;
      const targetZoom = 3;

      set((state) => ({
        camera: { x: targetX, y: targetY, zoom: targetZoom },
        selectedStar: starId,
      }));
    },

    createConnection: (star1: string, star2: string) => {
      const newConnection: StarConnection = {
        id: crypto.randomUUID(),
        star1_id: star1,
        star2_id: star2,
        connection_type: 'related',
        created_at: new Date().toISOString(),
      };

      set((state) => ({
        connections: [...state.connections, newConnection],
      }));
    },

    updateDiaryEntry: async (id: string, data: Partial<DiaryEntry>) => {
      set({ isLoading: true, error: null });
      try {
        const { data: updatedEntry, error } = await supabase
          .from('diary_entries')
          .update(data)
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        set((state) => ({
          entries: state.entries.map(entry => 
            entry.id === id ? { ...entry, ...updatedEntry } : entry
          ),
          isLoading: false,
        }));
      } catch (error) {
        set({ error: (error as Error).message, isLoading: false });
      }
    },

    deleteDiaryEntry: async (id: string) => {
      set({ isLoading: true, error: null });
      try {
        const { error } = await supabase
          .from('diary_entries')
          .delete()
          .eq('id', id);

        if (error) throw error;

        set((state) => ({
          entries: state.entries.filter(entry => entry.id !== id),
          stars: state.stars.filter(star => star.entry_id !== id),
          connections: state.connections.filter(conn => 
            conn.star1_id !== state.stars.find(s => s.entry_id === id)?.id &&
            conn.star2_id !== state.stars.find(s => s.entry_id === id)?.id
          ),
          isLoading: false,
        }));
      } catch (error) {
        set({ error: (error as Error).message, isLoading: false });
      }
    },

    setSelectedStar: (starId: string | null) => {
      set({ selectedStar: starId });
    },

    setEditorMode: (mode: 'create' | 'edit' | 'view') => {
      set({ editorMode: mode });
    },

    setIsEditing: (isEditing: boolean) => {
      set({ isEditing });
    },

    setCamera: (camera: StarMapCamera) => {
      set({ camera });
    },

    loadDiaryData: async () => {
      set({ isLoading: true, error: null });
      try {
        // Load entries (no space_id filter since it's removed)
        const { data: entries, error: entriesError } = await supabase
          .from('diary_entries')
          .select('*')
          .order('created_at', { ascending: false });

        if (entriesError) throw entriesError;

        // Load stars
        const { data: stars, error: starsError } = await supabase
          .from('diary_stars')
          .select('*')
          .in('entry_id', entries.map(e => e.id));

        if (starsError) throw starsError;

        // Load connections
        const { data: connections, error: connectionsError } = await supabase
          .from('star_connections')
          .select('*')
          .in('star1_id', stars.map(s => s.id))
          .in('star2_id', stars.map(s => s.id));

        if (connectionsError) throw connectionsError;

        set({
          entries: entries || [],
          stars: stars || [],
          connections: connections || [],
          isLoading: false,
        });
      } catch (error) {
        set({ error: (error as Error).message, isLoading: false });
      }
    },

    createDiaryEntry: async (data: Omit<DiaryEntry, 'id' | 'created_at' | 'updated_at'>) => {
      set({ isLoading: true, error: null });
      try {
        const { data: newEntry, error } = await supabase
          .from('diary_entries')
          .insert([data])
          .select()
          .single();

        if (error) throw error;

        // Add star for new entry
        get().addStar(newEntry);

        set({ isLoading: false });
      } catch (error) {
        set({ error: (error as Error).message, isLoading: false });
      }
    },
  }))
);