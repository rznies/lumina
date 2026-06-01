import React from 'react';
import { View } from '@/components/tw';
import { ViewProps } from 'react-native';

interface GlassCardProps extends ViewProps {
    className?: string;
    children: React.ReactNode;
}

export function GlassCard({ className, children, ...props }: GlassCardProps) {
    return (
        <View 
            className={`bg-surface-glass border border-border-subtle rounded-3xl overflow-hidden ${className}`}
            {...props}
        >
            {children}
        </View>
    );
}