import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from '@/components/tw';
import { MoreHorizontal, ChevronDown, Music, Moon, Sun, Pause, Square, Play } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FocusRing } from '@/components/FocusRing';
import { useFocusTimer } from '@/hooks/useFocusTimer';
import { router } from 'expo-router';

export default function FocusScreen() {
  const insets = useSafeAreaInsets();
  const { timeLeft, totalTime, isActive, taskName, startTimer, stopTimer, pauseTimer, setTotalTime } = useFocusTimer();

  const progress = totalTime > 0 ? timeLeft / totalTime : 0;
  
  // Format time (mm:ss)
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <View className="flex-1 bg-black items-center justify-between pb-8">
      {/* Header */}
      <View className="w-full flex-row items-center justify-between px-6 pt-4" style={{ paddingTop: insets.top }}>
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 rounded-full items-center justify-center hover:bg-white/5">
          <ChevronDown size={24} color="rgba(255,255,255,0.5)" />
        </TouchableOpacity>
        <View className="flex-col items-center">
          <Text className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase font-display">Focus Session</Text>
        </View>
        <TouchableOpacity className="w-10 h-10 rounded-full items-center justify-center hover:bg-white/5">
          <MoreHorizontal size={20} color="rgba(255,255,255,0.5)" />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View className="flex-1 items-center justify-center w-full px-6 pb-20">
        
        {/* Intent Pill */}
        <View className="bg-white/5 border border-white/10 rounded-full px-5 py-3 mb-14 flex-row items-center gap-3 backdrop-blur-3xl shadow-2xl">
           <View className="relative w-2 h-2">
              {isActive && <View className="absolute inset-0 bg-primary rounded-full opacity-75 animate-ping" />}
              <View className="w-2 h-2 bg-gradient-to-br from-primary to-secondary rounded-full" style={{ backgroundColor: '#FF453A' }} />
           </View>
           <View className="flex-row items-center gap-2.5">
              <Text className="text-[11px] text-white/40 font-bold uppercase tracking-wider font-display">Intent</Text>
              <View className="w-0.5 h-3 bg-white/10 rounded-full" />
              <Text className="text-[13px] text-white/90 font-medium tracking-wide font-display">{taskName || 'Deep Work'}</Text>
           </View>
        </View>

        {/* Timer Circle */}
        <View className="relative w-[320px] h-[320px] items-center justify-center mb-16">
            <FocusRing progress={progress} isActive={isActive} color="#FF453A" />

            <View className="absolute inset-0 items-center justify-center z-20">
                <Text className="text-[80px] leading-none font-light tracking-tighter text-white font-display tabular-nums shadow-lg shadow-white/10">
                    {formattedTime}
                </Text>
                <View className="mt-4 flex-row items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05]">
                    <View className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-primary' : 'bg-white/20'}`} style={{ backgroundColor: isActive ? '#FF453A' : undefined }} />
                    <Text className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase font-display">{isActive ? 'Focusing' : 'Paused'}</Text>
                </View>
            </View>
        </View>

        {/* Controls */}
        <View className="flex-row gap-4 w-full max-w-[340px]">
            {!isActive ? (
               <TouchableOpacity onPress={() => startTimer(timeLeft > 0 ? timeLeft : 1500)} className="flex-1 bg-white/[0.03] border border-white/[0.08] h-[72px] rounded-[24px] flex-row items-center justify-center gap-3 active:scale-[0.98]">
                    <Play size={28} color="white" fill="white" />
                    <Text className="text-[15px] font-medium text-white/90 font-display">Resume</Text>
               </TouchableOpacity>
            ) : (
                <TouchableOpacity onPress={() => pauseTimer()} className="flex-1 bg-white/[0.03] border border-white/[0.08] h-[72px] rounded-[24px] flex-row items-center justify-center gap-3 active:scale-[0.98]">
                    <Pause size={28} color="white" />
                    <Text className="text-[15px] font-medium text-white/90 font-display">Pause</Text>
                </TouchableOpacity>
            )}
            
            <TouchableOpacity onPress={() => { stopTimer(); setTotalTime(1500); }} className="flex-1 bg-white/[0.03] border border-white/[0.08] h-[72px] rounded-[24px] flex-row items-center justify-center gap-3 active:scale-[0.98]">
                <Square size={24} color="#FF453A" fill="#FF453A" />
                <Text className="text-[15px] font-medium text-white/90 font-display">Stop</Text>
            </TouchableOpacity>
        </View>

        {/* Bottom Toggles */}
        <View className="mt-12 flex-row gap-8">
            <TouchableOpacity className="items-center gap-3 opacity-60">
                <View className="w-12 h-12 rounded-full border border-white/10 items-center justify-center bg-black/20">
                    <Music size={20} color="white" />
                </View>
                <Text className="text-[10px] text-white/40 font-bold uppercase tracking-wider font-display">Sound</Text>
            </TouchableOpacity>
            <TouchableOpacity className="items-center gap-3 opacity-60">
                <View className="w-12 h-12 rounded-full border border-white/10 items-center justify-center bg-black/20">
                    <Moon size={20} color="white" />
                </View>
                <Text className="text-[10px] text-white/40 font-bold uppercase tracking-wider font-display">DND</Text>
            </TouchableOpacity>
            <TouchableOpacity className="items-center gap-3 opacity-60">
                <View className="w-12 h-12 rounded-full border border-white/10 items-center justify-center bg-black/20">
                    <Sun size={20} color="white" />
                </View>
                <Text className="text-[10px] text-white/40 font-bold uppercase tracking-wider font-display">Screen</Text>
            </TouchableOpacity>
        </View>

      </View>
    </View>
  );
}
