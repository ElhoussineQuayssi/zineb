import { useEffect } from 'react';
import { useDiaryStore } from './useDiaryStore';
import { supabase } from '@/lib/supabase';

export const useDiaryRealtime = (spaceId: string) => {
  const { addStar, updateDiaryEntry, deleteDiaryEntry } = useDiaryStore();

  useEffect(() => {
    // Subscribe to diary_entries changes
    const entriesSubscription = supabase
      .channel(`diary-entries-${spaceId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'diary_entries',
          filter: `space_id=eq.${spaceId}`,
        },
        (payload) => {
          const entry = payload.new as any;
          
          switch (payload.eventType) {
            case 'INSERT':
              // New entry created - add star
              addStar(entry);
              break;
            case 'UPDATE':
              // Entry updated
              updateDiaryEntry(entry.id, entry);
              break;
            case 'DELETE':
              // Entry deleted
              deleteDiaryEntry(entry.id);
              break;
          }
        }
      )
      .subscribe();

    // Subscribe to diary_stars changes for real-time star updates
    const starsSubscription = supabase
      .channel(`diary-stars-${spaceId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'diary_stars',
          filter: `entry_id.in.(${useDiaryStore.getState().entries.map(e => e.id).join(',')})`,
        },
        (payload) => {
          // Handle star updates if needed
          console.log('Star updated:', payload);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(entriesSubscription);
      supabase.removeChannel(starsSubscription);
    };
  }, [spaceId, addStar, updateDiaryEntry, deleteDiaryEntry]);
};