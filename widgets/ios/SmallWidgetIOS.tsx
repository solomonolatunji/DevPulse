'use no memo';

import { Voltra } from '@use-voltra/ios';

import { resolveHeroMetric } from '../shared/widget.constants';
import type { WidgetStatsData } from '../shared/widget.interface';

export const SmallWidgetIOS = ({ stats }: { stats: WidgetStatsData }) => {
  const hero = resolveHeroMetric(stats);
  const useGlass = stats.config?.colorStyle === 'dynamic_system';
  const accent = stats.theme.primary;

  const body = (
    <Voltra.VStack
      style={{
        flex: 1,
        justifyContent: 'space-between',
        padding: 14,
        backgroundColor: useGlass ? 'transparent' : stats.theme.surface,
      }}
    >
      <Voltra.HStack
        style={{ justifyContent: 'space-between', alignItems: 'center' }}
      >
        <Voltra.HStack style={{ alignItems: 'center', gap: 5 }}>
          <Voltra.Symbol name="waveform.path.ecg" size={12} tintColor={accent} />
          <Voltra.Text
            numberOfLines={1}
            style={{
              fontSize: 10,
              fontWeight: '700',
              letterSpacing: 0.6,
              color: stats.theme.textSecondary,
            }}
          >
            {hero.label.toUpperCase()}
          </Voltra.Text>
        </Voltra.HStack>
        <Voltra.Gauge
          value={hero.progress}
          minimumValue={0}
          maximumValue={1}
          gaugeStyle="accessoryCircularCapacity"
          tintColor={accent}
          style={{ width: 28, height: 28 }}
        />
      </Voltra.HStack>

      <Voltra.VStack style={{ gap: 2 }}>
        <Voltra.Text
          numberOfLines={1}
          style={{
            fontSize: 28,
            fontWeight: '800',
            letterSpacing: -0.8,
            color: stats.theme.text,
          }}
        >
          {hero.value}
        </Voltra.Text>
        <Voltra.Text
          numberOfLines={1}
          style={{
            fontSize: 11,
            fontWeight: '500',
            color: stats.theme.textSecondary,
          }}
        >
          {hero.sublabel}
        </Voltra.Text>
      </Voltra.VStack>
    </Voltra.VStack>
  );

  return (
    <Voltra.Link destination={hero.deepLink}>
      {useGlass ? <Voltra.GlassContainer>{body}</Voltra.GlassContainer> : body}
    </Voltra.Link>
  );
};
