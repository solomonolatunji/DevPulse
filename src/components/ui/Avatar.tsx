import { View } from 'react-native';

import { Image, type ImageProps } from 'expo-image';

import { useTheme } from '@/hooks/use-theme';

interface AvatarProps {
  source?: ImageProps['source'];
  initials?: string;
  size?: number;
  altColor?: string;
  textColor?: string;
}

export const Avatar = ({ source, size = 40, altColor }: AvatarProps) => {
  const { theme } = useTheme();

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: altColor || theme.colors.surfaceHighlight,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {source ? (
        <Image
          source={source}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={200}
        />
      ) : null}
    </View>
  );
};
