import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Rect, Circle } from 'react-native-svg';
import Animated, { 
    useAnimatedProps, 
    useSharedValue, 
    withRepeat, 
    withTiming, 
    Easing 
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function DynamicBackground() {
    return (
        <View style={StyleSheet.absoluteFill}>
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#000000' }} />
            <Svg height="100%" width="100%" style={StyleSheet.absoluteFill}>
                <Defs>
                    <RadialGradient id="grad1" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%" gradientUnits="userSpaceOnUse">
                        <Stop offset="0%" stopColor="#FF3B30" stopOpacity="0.2" />
                        <Stop offset="100%" stopColor="#FF3B30" stopOpacity="0" />
                    </RadialGradient>
                    <RadialGradient id="grad2" cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%" gradientUnits="userSpaceOnUse">
                        <Stop offset="0%" stopColor="#FF9500" stopOpacity="0.15" />
                        <Stop offset="100%" stopColor="#FF9500" stopOpacity="0" />
                    </RadialGradient>
                </Defs>
                
                {/* Top Left Blob */}
                <Circle cx="0" cy="0" r="300" fill="url(#grad1)" />
                
                {/* Bottom Right Blob */}
                <Circle cx={width} cy={height * 0.8} r="250" fill="url(#grad2)" />
            </Svg>
        </View>
    );
}