import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from '@/components/tw';
import { Settings, TrendingUp, Clock, Sparkles, Zap, Code, BookOpen, Lightbulb, ChevronRight } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient as SvgLinearGradient, Stop, Path, Line, Circle } from 'react-native-svg';
import { GlassCard } from '@/components/GlassCard';

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const [range, setRange] = useState('Week');

  return (
    <View className="flex-1 bg-black">
      {/* Header */}
      <View className="px-6 pb-4 pt-4" style={{ paddingTop: insets.top }}>
         <View className="flex-row items-center justify-between mb-6">
            <Text className="text-white text-[28px] font-light tracking-tight font-display">History</Text>
            <TouchableOpacity className="w-10 h-10 rounded-full items-center justify-center bg-surface-glass active:bg-white/10">
                <Settings size={20} color="rgba(255,255,255,0.7)" />
            </TouchableOpacity>
         </View>

         {/* Segmented Control */}
         <View className="flex-row p-1 bg-surface-glass border border-border-subtle rounded-xl h-[44px]">
            {['Week', 'Month', 'Year'].map((item) => (
                <TouchableOpacity 
                    key={item} 
                    onPress={() => setRange(item)}
                    className={`flex-1 items-center justify-center rounded-lg ${range === item ? 'bg-white shadow-sm' : ''}`}
                >
                    <Text className={`text-[13px] font-medium font-display ${range === item ? 'text-black' : 'text-white/40'}`}>
                        {item}
                    </Text>
                </TouchableOpacity>
            ))}
         </View>
      </View>

      <ScrollView className="flex-1" contentContainerClassName="px-6 pb-36 pt-2">
         {/* Weekly Trend Card */}
         <GlassCard className="p-6 mb-4">
            <View className="flex-row justify-between items-start mb-8">
                <View>
                    <Text className="text-white/60 text-[13px] font-medium mb-1 font-display">Total Focus</Text>
                    <View className="flex-row items-baseline gap-2">
                        <Text className="text-[34px] font-medium text-white tracking-tight font-display">32h <Text className="text-xl text-white/30">12m</Text></Text>
                    </View>
                </View>
                <View className="flex-row items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                    <TrendingUp size={12} color="#10B981" />
                    <Text className="text-xs font-bold text-emerald-500 font-display">+12%</Text>
                </View>
            </View>
            
            {/* Area Chart - Simplified */}
            <View className="h-32 w-full">
                <Svg width="100%" height="100%" viewBox="0 0 100 50" preserveAspectRatio="none">
                    <Defs>
                        <SvgLinearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0%" stopColor="#FF3B30" stopOpacity="0.2" />
                            <Stop offset="100%" stopColor="#FF3B30" stopOpacity="0" />
                        </SvgLinearGradient>
                    </Defs>
                    {/* Grid */}
                    <Line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    
                    <Path d="M0 45 C 15 40, 25 42, 35 25 C 45 10, 55 5, 65 15 C 75 25, 85 20, 92 10 L 100 5 V 50 H 0 Z" fill="url(#chartFill)" />
                    <Path d="M0 45 C 15 40, 25 42, 35 25 C 45 10, 55 5, 65 15 C 75 25, 85 20, 92 10 L 100 5" fill="none" stroke="#FF453A" strokeWidth="2" strokeLinecap="round" />
                </Svg>
                <View className="flex-row justify-between mt-3 px-1">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                        <Text key={i} className="text-[10px] text-white/20 font-bold font-display">{d}</Text>
                    ))}
                </View>
            </View>
         </GlassCard>

         {/* Stats Grid */}
         <View className="flex-row gap-3 mb-8">
            <GlassCard className="flex-1 p-4 items-center justify-center gap-2">
                <Text className="text-white/40 text-[11px] font-bold uppercase tracking-wider">Sessions</Text>
                <Text className="text-2xl font-medium text-white">14</Text>
            </GlassCard>
            <GlassCard className="flex-1 p-4 items-center justify-center gap-2">
                <Text className="text-white/40 text-[11px] font-bold uppercase tracking-wider">Avg</Text>
                <Text className="text-2xl font-medium text-white">45m</Text>
            </GlassCard>
         </View>

         {/* Recent Sessions List */}
         <View>
            <Text className="text-white/40 text-[13px] font-bold uppercase tracking-widest mb-4 px-1">Recent</Text>
            
            <View className="gap-3">
                {[
                    { icon: Code, color: '#3B82F6', title: 'Project Phoenix', time: '2h 30m', tag: 'Deep Work' },
                    { icon: BookOpen, color: '#F59E0B', title: 'Market Research', time: '45m', tag: 'Learning' },
                    { icon: Lightbulb, color: '#8B5CF6', title: 'Brainstorming', time: '1h 15m', tag: 'Creative' }
                ].map((session, i) => (
                    <GlassCard key={i} className="p-4 flex-row items-center gap-4 active:bg-white/5">
                        <View className="w-10 h-10 rounded-full bg-white/5 items-center justify-center">
                            <session.icon size={18} color="white" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-[15px] font-medium text-white font-display">{session.title}</Text>
                            <Text className="text-[12px] text-white/30">{session.tag} • {session.time}</Text>
                        </View>
                        <ChevronRight size={16} color="rgba(255,255,255,0.2)" />
                    </GlassCard>
                ))}
            </View>
         </View>
      </ScrollView>
    </View>
  );
}
