import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';

const { height: SCREEN_HEIGHT, width: SCREEN_WIDTH } = Dimensions.get('window');

interface BlastLaserProps {
  target: { x: number, y: number } | null;
}

export const BlastLaser: React.FC<BlastLaserProps> = ({ target }) => {
  if (!target) return null;

  const startX = SCREEN_WIDTH / 2;
  const startY = SCREEN_HEIGHT - 100; // Vị trí súng ở dưới đáy
  
  const dx = target.x - startX;
  const dy = target.y - startY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  return (
    <View 
      style={[
        styles.laser, 
        {
          left: startX,
          top: startY,
          width: distance,
          transform: [
            { translateX: -distance / 2 },
            { translateY: -3 },
            { rotate: `${angle}deg` },
            { translateX: distance / 2 },
          ]
        }
      ]} 
    />
  );
};

const styles = StyleSheet.create({
  laser: {
    position: 'absolute',
    height: 6,
    backgroundColor: '#38BDF8',
    borderRadius: 3,
    zIndex: 5,
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  }
});
