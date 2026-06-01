import React from 'react';
import { Tabs } from 'expo-router';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { BarChart3, Timer, History } from 'lucide-react-native';

import Colors from '@/constants/Colors';
import { DynamicBackground } from '@/components/DynamicBackground';

export default function TabLayout() {
  const colorScheme = useRNColorScheme() ?? 'light';

  return (
    <>
      <DynamicBackground />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme].tint,
          tabBarInactiveTintColor: Colors[colorScheme].tabIconDefault,
          headerStyle: {
            backgroundColor: 'transparent',
          },
          headerTransparent: true,
          tabBarStyle: {
            backgroundColor: colorScheme === 'dark' ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.5)',
            borderTopWidth: 0,
            elevation: 0,
            position: 'absolute',
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Insights',
            tabBarIcon: ({ color, size }) => (
              <BarChart3 size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="two"
          options={{
            title: 'Focus',
            tabBarIcon: ({ color, size }) => (
              <Timer size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="log"
          options={{
            title: 'History',
            tabBarIcon: ({ color, size }) => (
              <History size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
