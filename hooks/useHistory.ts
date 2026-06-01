import { useState, useCallback, useEffect } from 'react';
import { getHistoryFromDb } from '../utils/database';

export function useHistory() {
    const [sessions, setSessions] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const refreshHistory = useCallback(async () => {
        const data = await getHistoryFromDb();
        setSessions(data);
        setIsLoading(false);
    }, []);

    useEffect(() => {
        refreshHistory();
    }, [refreshHistory]);

    return { sessions, isLoading, refreshHistory };
}

export function useDailyStats(sessions: any[]) {
    const [score, setScore] = useState(60);

    useEffect(() => {
        const now = Date.now();
        const oneDayAgo = now - 24 * 60 * 60 * 1000;

        const recentSessions = sessions.filter(s => s.timestamp > oneDayAgo && s.success === 1);
        const totalMinutes = recentSessions.reduce((acc, s) => acc + (s.duration / 60), 0);

        // Score logic: 1 minute = 0.5 points, capped at 100
        const calculatedScore = Math.min(60 + totalMinutes * 0.5, 100);
        setScore(Math.round(calculatedScore));
    }, [sessions]);

    return { score };
}
