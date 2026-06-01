import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from '@/components/tw';
import { Settings, TrendingUp, Zap, Flame, ArrowUpRight, Timer, Headphones, Play, PlayCircle, BarChart3, ChevronRight } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient as SvgLinearGradient, Stop, Circle, Path, Line } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';
import { GlassCard } from '@/components/GlassCard';

export default function InsightsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-black">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 pb-6" style={{ paddingTop: insets.top + 20 }}>
        <View>
          <Text className="text-white text-[28px] font-light tracking-tight font-display">Insights</Text>
          <Text className="text-white/40 text-[13px] font-medium tracking-wide uppercase mt-1 font-display">Sunday, Jan 18</Text>
        </View>
        <TouchableOpacity className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-glass border border-border-subtle active:bg-white/10">
          <Settings size={20} color="rgba(255,255,255,0.7)" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerClassName="px-6 pb-32">
        
        {/* Focus Score Card - Simplified */}
        <GlassCard className="w-full p-6 flex-row items-center justify-between mb-4">
             <View>
                <View className="flex-row items-center gap-2 mb-1">
                    <Text className="text-white/60 text-[13px] font-medium tracking-wide font-display">Focus Score</Text>
                    <View className="px-2 py-0.5 rounded-full bg-white/10">
                        <Text className="text-[10px] font-bold text-emerald-400">+12%</Text>
                    </View>
                </View>
                <Text className="text-[56px] font-light text-white tracking-tighter leading-tight font-display">85</Text>
                <Text className="text-white/30 text-[11px] font-medium mt-1">Top 10% of users today</Text>
             </View>
             
             {/* Simplified Visual */}
             <View className="w-20 h-20 rounded-full border-4 border-surface-glass items-center justify-center relative">
                 <Svg width="100%" height="100%" className="-rotate-90 absolute">
                    <Circle cx="40" cy="40" r="34" stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="none" />
                    <Circle 
                        cx="40" cy="40" r="34" 
                        stroke="#FF9500" 
                        strokeWidth="4" 
                        fill="none"
                        strokeDasharray={213}
                        strokeDashoffset={213 * 0.15}
                        strokeLinecap="round" 
                    />
                 </Svg>
                 <Zap size={28} color="#FF9500" />
             </View>
        </GlassCard>

        {/* Stats Grid */}
        <View className="flex-row gap-4 mb-4">
            <GlassCard className="flex-1 p-5 aspect-[1/0.9] justify-between">
                <View className="w-10 h-10 rounded-full bg-white/5 items-center justify-center">
                    <Flame size={20} color="#FF453A" />
                </View>
                <View>
                    <Text className="text-3xl font-medium text-white tracking-tight">12</Text>
                    <Text className="text-white/40 text-xs font-medium mt-1">Day Streak</Text>
                </View>
            </GlassCard>

            <GlassCard className="flex-1 p-5 aspect-[1/0.9] justify-between">
                <View className="w-10 h-10 rounded-full bg-white/5 items-center justify-center">
                    <Timer size={20} color="#FF9F0A" />
                </View>
                <View>
                    <Text className="text-3xl font-medium text-white tracking-tight">2h <Text className="text-xl text-white/40">15m</Text></Text>
                    <Text className="text-white/40 text-xs font-medium mt-1">Focus Time</Text>
                </View>
            </GlassCard>
        </View>

        {/* Peak Productivity - Cleaner */}
        <GlassCard className="w-full p-6 mb-4 min-h-[200px]">
            <View className="flex-row justify-between items-start mb-6">
                <View>
                    <Text className="text-white/60 text-[13px] font-medium mb-1">Peak Productivity</Text>
                    <Text className="text-white text-xl font-medium">10:00 AM</Text>
                </View>
                <View className="flex-row gap-1 bg-white/5 rounded-lg p-0.5">
                    <View className="px-3 py-1 rounded-md bg-white/10"><Text className="text-[10px] text-white font-bold">D</Text></View>
                    <View className="px-3 py-1 rounded-md"><Text className="text-[10px] text-white/30 font-bold">W</Text></View>
                </View>
            </View>
            
            <View className="h-24 w-full">
               <Svg width="100%" height="100%" viewBox="0 0 100 50" preserveAspectRatio="none">
                  <Defs>
                    <SvgLinearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0%" stopColor="#FF3B30" stopOpacity="0.3" />
                        <Stop offset="100%" stopColor="#FF3B30" stopOpacity="0" />
                    </SvgLinearGradient>
                  </Defs>
                  {/* Grid Lines - Subtle */}
                  <Line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                  
                  {/* Chart Line */}
                  <Path d="M0 50 C 20 50, 30 20, 50 15 S 80 40, 100 35 L 100 50 Z" fill="url(#chartGradient)" />
                  <Path d="M0 50 C 20 50, 30 20, 50 15 S 80 40, 100 35" fill="none" stroke="#FF453A" strokeWidth="2" strokeLinecap="round" />
               </Svg>
            </View>
        </GlassCard>

        {/* Quick Action / Playlist */}
        <GlassCard className="w-full p-4 flex-row items-center justify-between active:bg-white/10">
             <View className="flex-row items-center gap-4">
                <View className="w-12 h-12 rounded-[14px] bg-white/5 items-center justify-center">
                   <Headphones size={22} color="white" />
                </View>
                <View>
                   <Text className="text-white text-[15px] font-medium">Deep Work Playlist</Text>
                   <Text className="text-white/40 text-[12px]">45 mins • Electronic</Text>
                </View>
             </View>
             <ChevronRight size={20} color="rgba(255,255,255,0.3)" />
        </GlassCard>
      </ScrollView>

      {/* Floating Action Button */}
      <View className="absolute bottom-6 self-center z-20">
        <Link href="/modal" asChild>
        <TouchableOpacity className="h-[56px] px-8 rounded-full flex-row items-center justify-center gap-3 bg-white shadow-xl shadow-white/5 active:scale-95 transition-transform">
           <PlayCircle size={20} color="black" fill="black" />
           <Text className="text-black text-[15px] font-bold tracking-wide font-display">Start Session</Text>
        </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}
