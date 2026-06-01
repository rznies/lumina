import React from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
    useAnimatedProps,
    withTiming,
    withRepeat,
    withSequence,
    useDerivedValue,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface FocusRingProps {
    progress: number;
    isActive: boolean;
    color: string;
}

const SIZE = 320;
const STROKE_WIDTH = 10;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function FocusRing({ progress, isActive, color }: FocusRingProps) {
    const progressProps = useAnimatedProps(() => {
        return {
            strokeDashoffset: withTiming(CIRCUMFERENCE * (1 - progress), { duration: 500 }),
        };
    });

    const glowOpacity = useDerivedValue(() => {
        if (!isActive) return withTiming(0);
        return withRepeat(withSequence(withTiming(0.6, { duration: 1000 }), withTiming(0.3, { duration: 1000 })), -1, true);
    });

    const glowProps = useAnimatedProps(() => {
        return {
             strokeDashoffset: withTiming(CIRCUMFERENCE * (1 - progress), { duration: 500 }),
             opacity: glowOpacity.value
        };
    });

    return (
        <View className="items-center justify-center w-[320px] h-[320px]">
            {/* Background Track */}
            <Svg width={SIZE} height={SIZE} className="-rotate-90">
                <Circle
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={RADIUS}
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth={STROKE_WIDTH}
                    fill="transparent"
                />

                {/* Glow Layer */}
                <AnimatedCircle
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={RADIUS}
                    stroke={color}
                    strokeWidth={STROKE_WIDTH + 4}
                    fill="transparent"
                    strokeDasharray={CIRCUMFERENCE}
                    animatedProps={glowProps}
                    strokeLinecap="round"
                />

                {/* Core Progress Stroke */}
                <AnimatedCircle
                    cx={SIZE / 2}
                    cy={SIZE / 2}
                    r={RADIUS}
                    stroke={color}
                    strokeWidth={STROKE_WIDTH}
                    fill="transparent"
                    strokeDasharray={CIRCUMFERENCE}
                    animatedProps={progressProps}
                    strokeLinecap="round"
                />
            </Svg>
        </View>
    );
}
