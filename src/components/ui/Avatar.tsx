import { View } from 'react-native';

import { Image, type ImageProps } from 'expo-image';

import { useTheme } from '@/hooks/use-theme';

import { Typography } from './Typography';

interface AvatarProps {
  source?: ImageProps['source'];
  initials?: string;
  size?: number;
  altColor?: string;
  textColor?: string;
}

const getInitials = (value?: string) => {
  const trimmed = value?.trim();
  if (!trimmed) return '?';
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return trimmed.slice(0, 2).toUpperCase();
};

export const Avatar = ({
  source,
  initials,
  size = 40,
  altColor,
  textColor,
}: AvatarProps) => {
  const { theme } = useTheme();
  const fontSize = Math.max(11, Math.round(size * 0.36));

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
      ) : (
        <Typography
          weight="bold"
          color={textColor || theme.colors.text}
          style={{ fontSize }}
        >
          {getInitials(initials)}
        </Typography>
      )}
    </View>
  );
};
