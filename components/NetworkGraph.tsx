import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withRepeat, 
  Easing 
} from 'react-native-reanimated';
import { THEME } from '../types/network';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BAR_COUNT = 30;
const BAR_WIDTH = (SCREEN_WIDTH - 64) / BAR_COUNT;

export const NetworkGraph: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.barsContainer}>
        {Array.from({ length: BAR_COUNT }).map((_, i) => (
          <AnimatedBar key={i} index={i} />
        ))}
      </View>
    </View>
  );
};

const AnimatedBar: React.FC<{ index: number }> = ({ index }) => {
  const height = useSharedValue(10 + Math.random() * 40);

  useEffect(() => {
    height.value = withRepeat(
      withTiming(10 + Math.random() * 60, {
        duration: 500 + Math.random() * 1000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    height: height.value,
  }));

  return (
    <Animated.View 
      style={[
        styles.bar, 
        animatedStyle,
        { backgroundColor: index % 5 === 0 ? THEME.primary : THEME.accent }
      ]} 
    />
  );
};

const styles = StyleSheet.create({
  container: {
    height: 80,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    marginVertical: 10,
    backgroundColor: THEME.background,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '100%',
  },
  bar: {
    width: BAR_WIDTH - 2,
    borderRadius: 2,
    opacity: 0.8,
  },
});
