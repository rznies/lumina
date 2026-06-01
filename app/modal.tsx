import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from '@/components/tw';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';

export default function ModalScreen() {
    const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-black">
      <StatusBar style="light" />
      
      <View className="flex-1 px-6 pt-6" style={{ paddingTop: insets.top }}>
        {/* Simple Header */}
        <View className="flex-row items-center justify-between mb-16">
            <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-white/40 text-[15px] font-medium font-display">Cancel</Text>
            </TouchableOpacity>
             <View className="flex-row gap-2">
                <View className="w-1.5 h-1.5 rounded-full bg-white/10" />
                <View className="w-4 h-1.5 rounded-full bg-white" />
                <View className="w-1.5 h-1.5 rounded-full bg-white/10" />
            </View>
            <View className="w-10" /> {/* Spacer */}
        </View>

        <View className="flex-1 items-center">
            <Text className="text-white/40 text-[13px] font-bold font-display text-center mb-6 uppercase tracking-[0.2em]">Set Intent</Text>
            
            {/* Hero Input */}
            <TextInput 
                className="w-full text-white text-[42px] leading-tight font-light text-center mb-16 px-4"
                placeholder="What are you working on?"
                placeholderTextColor="rgba(255,255,255,0.1)"
                multiline
                textAlign="center"
                autoFocus
                selectionColor="#FF453A"
                maxLength={40}
            />

            {/* Quick Suggestions */}
            <View className="w-full items-center">
                <Text className="text-white/20 text-[11px] font-bold uppercase tracking-[0.15em] font-display mb-6">Suggestions</Text>
                <View className="flex-row flex-wrap justify-center gap-3 px-4">
                    {['Deep Work', 'Reading', 'Coding', 'Design', 'Journaling', 'Writing'].map((tag) => (
                        <TouchableOpacity key={tag} className="px-6 py-3 rounded-full bg-surface-glass border border-border-subtle active:bg-white/10">
                            <Text className="text-white/70 text-[15px] font-medium font-display">{tag}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>

        {/* Bottom Button */}
        <View className="w-full mb-6" style={{ paddingBottom: insets.bottom }}>
             <TouchableOpacity onPress={() => router.push('/(tabs)/two')} className="w-full h-[56px] rounded-full overflow-hidden active:scale-[0.98] transition-all bg-white items-center justify-center">
                <Text className="text-black font-bold text-[16px] tracking-wide font-display">Start Session</Text>
             </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
