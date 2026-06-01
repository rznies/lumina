import React, { createContext, useContext, useState, useEffect } from 'react';

interface Session {
    id: string;
    duration: number;
    task: string;
    timestamp: number;
}

interface AppState {
    dailyScore: number;
    sessions: Session[];
    currentTask: string;
    addSession: (duration: number, task: string) => void;
    setCurrentTask: (task: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [sessions, setSessions] = useState<Session[]>([]);
    const [currentTask, setCurrentTask] = useState('');
    const [dailyScore, setDailyScore] = useState(65); // Initial seed score

    useEffect(() => {
        // Basic score calculation based on session count
        const baseScore = 60;
        const bonus = Math.min(sessions.length * 8, 40);
        setDailyScore(baseScore + bonus);
    }, [sessions]);

    const addSession = (duration: number, task: string) => {
        setSessions(prev => [
            {
                id: Math.random().toString(36).substring(7),
                duration,
                task: task || 'Quick Session',
                timestamp: Date.now(),
            },
            ...prev,
        ]);
    };

    return (
        <AppContext.Provider value={{ dailyScore, sessions, currentTask, addSession, setCurrentTask }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within AppProvider');
    return context;
}
