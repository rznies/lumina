import { useState, useEffect, useRef, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import * as Haptics from 'expo-haptics';
import { addSessionToDb } from '../utils/database';

const TARGET_END_TIME_KEY = '@lumina/target_end_time';
const TASK_KEY = '@lumina/current_task';

export function useFocusTimer() {
    const [timeLeft, setTimeLeft] = useState(0);
    const [totalTime, setTotalTime] = useState(1500);
    const [isActive, setIsActive] = useState(false);
    const [taskName, setTaskName] = useState('');

    const timerRef = useRef<NodeJS.Timeout | null>(null);

    // Sync with storage on mount
    useEffect(() => {
        const resumeTimer = async () => {
            const storedEndTime = await AsyncStorage.getItem(TARGET_END_TIME_KEY);
            const storedTask = await AsyncStorage.getItem(TASK_KEY);

            if (storedTask) setTaskName(storedTask);

            if (storedEndTime) {
                const endTime = parseInt(storedEndTime, 10);
                const now = Date.now();
                if (endTime > now) {
                    const remaining = Math.round((endTime - now) / 1000);
                    setTimeLeft(remaining);
                    setIsActive(true);
                } else {
                    // Timer finished while app was closed
                    await handleTimerFinish(storedTask || '');
                }
            }
        };
        resumeTimer();
    }, []);

    const handleTimerFinish = async (task: string) => {
        setIsActive(false);
        setTimeLeft(0);
        await AsyncStorage.removeItem(TARGET_END_TIME_KEY);
        await addSessionToDb(task, totalTime, true);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    };

    const startTimer = async (duration: number) => {
        const endTime = Date.now() + duration * 1000;
        await AsyncStorage.setItem(TARGET_END_TIME_KEY, endTime.toString());
        await AsyncStorage.setItem(TASK_KEY, taskName);

        setTimeLeft(duration);
        setTotalTime(duration);
        setIsActive(true);

        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid);

        // Schedule Notification
        await Notifications.scheduleNotificationAsync({
            content: {
                title: "Focus Complete!",
                body: `Your session "${taskName || 'Deep Work'}" is finished.`,
                sound: true,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
                seconds: duration,
                repeats: false
            },
        });
    };

    const stopTimer = async () => {
        setIsActive(false);
        setTimeLeft(0);
        if (timerRef.current) clearInterval(timerRef.current as any);
        await AsyncStorage.removeItem(TARGET_END_TIME_KEY);
        await Notifications.cancelAllScheduledNotificationsAsync();
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    };

    const pauseTimer = async () => {
        setIsActive(false);
        if (timerRef.current) clearInterval(timerRef.current as any);
        await AsyncStorage.removeItem(TARGET_END_TIME_KEY);
        await Notifications.cancelAllScheduledNotificationsAsync();
    };

    // The actual interval loop
    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000) as any;
        } else if (timeLeft === 0 && isActive) {
            handleTimerFinish(taskName);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current as any);
        };
    }, [isActive, timeLeft, taskName]);

    // Handle AppState (Background/Foreground)
    useEffect(() => {
        const subscription = AppState.addEventListener('change', async (nextAppState: AppStateStatus) => {
            if (nextAppState === 'active' && isActive) {
                const storedEndTime = await AsyncStorage.getItem(TARGET_END_TIME_KEY);
                if (storedEndTime) {
                    const endTime = parseInt(storedEndTime, 10);
                    const now = Date.now();
                    const remaining = Math.round((endTime - now) / 1000);
                    if (remaining > 0) {
                        setTimeLeft(remaining);
                    } else {
                        await handleTimerFinish(taskName);
                    }
                }
            }
        });
        return () => subscription.remove();
    }, [isActive, taskName]);

    return {
        timeLeft,
        totalTime,
        isActive,
        taskName,
        setTaskName,
        startTimer,
        stopTimer,
        pauseTimer,
        setTotalTime,
    };
}
