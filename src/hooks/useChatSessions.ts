import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface ChatSession {
  id: string;
  title: string;
  messages: any;
  platform: string;
  last_activity: string;
  created_at: string;
}

export const useChatSessions = (userId?: string, guestToken?: string) => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSessions = async () => {
    if (!userId && !guestToken) return;
    
    setLoading(true);
    try {
      let query = supabase
        .from('chat_sessions')
        .select('*')
        .order('last_activity', { ascending: false })
        .limit(15);

      if (userId) {
        query = query.eq('user_id', userId);
      } else if (guestToken) {
        query = query.eq('guest_token', guestToken);
      }

      const { data, error } = await query;
      
      if (error) throw error;
      setSessions((data || []).map(session => ({
        ...session,
        messages: typeof session.messages === 'string' ? JSON.parse(session.messages) : session.messages
      })));
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSession = async (
    title: string,
    messages: ChatMessage[],
    platform: string,
    sessionId?: string
  ) => {
    try {
      const sessionData = {
        title,
        messages: JSON.stringify(messages),
        platform,
        last_activity: new Date().toISOString(),
        ...(userId ? { user_id: userId } : { guest_token: guestToken })
      };

      if (sessionId) {
        // Update existing session
        const { error } = await supabase
          .from('chat_sessions')
          .update(sessionData)
          .eq('id', sessionId);
        
        if (error) throw error;
      } else {
        // Create new session
        const { data, error } = await supabase
          .from('chat_sessions')
          .insert(sessionData)
          .select()
          .single();
        
        if (error) throw error;
        return data.id;
      }
    } catch (error) {
      console.error('Error saving session:', error);
      throw error;
    }
  };

  const deleteSession = async (sessionId: string) => {
    try {
      const { error } = await supabase
        .from('chat_sessions')
        .delete()
        .eq('id', sessionId);
      
      if (error) throw error;
      await fetchSessions();
    } catch (error) {
      console.error('Error deleting session:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchSessions();
  }, [userId, guestToken]);

  return {
    sessions,
    loading,
    fetchSessions,
    saveSession,
    deleteSession
  };
};