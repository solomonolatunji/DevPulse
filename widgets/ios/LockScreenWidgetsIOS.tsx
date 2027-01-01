'use no memo';

import { Voltra } from '@use-voltra/ios';

import { resolveHeroMetric } from '../shared/widget.constants';
import type { WidgetStatsData } from '../shared/widget.interface';

export const AccessoryCircularWidgetIOS = ({
  stats,
}: {
  stats: WidgetStatsData;
}) => {
  const hero = resolveHeroMetric(stats);
  return (
    <Voltra.Link destination={hero.deepLink}>
      <Voltra.Gauge
        value={hero.progress}
        minimumValue={0}
        maximumValue={1}
        gaugeStyle="accessoryCircularCapacity"
        currentValueLabel={
          <Voltra.Text style={{ fontSize: 11, fontWeight: '800' }}>
            {Math.round(hero.progress * 100)}%
          </Voltra.Text>
        }
      />
    </Voltra.Link>
  );
};

export const AccessoryRectangularWidgetIOS = ({
  stats,
}: {
  stats: WidgetStatsData;
}) => {
  const hero = resolveHeroMetric(stats);
  return (
    <Voltra.Link destination={hero.deepLink}>
      <Voltra.VStack style={{ gap: 3 }}>
        <Voltra.HStack style={{ alignItems: 'center', gap: 4 }}>
          <Voltra.Symbol name="waveform.path.ecg" size={11} />
          <Voltra.Text
            numberOfLines={1}
            style={{ fontSize: 11, fontWeight: '700' }}
          >
            {hero.label}
          </Voltra.Text>
        </Voltra.HStack>
        <Voltra.Text
          numberOfLines={1}
          style={{ fontSize: 16, fontWeight: '800' }}
        >
          {hero.value}
        </Voltra.Text>
        <Voltra.LinearProgressView value={hero.progress} maximumValue={1} />
        <Voltra.Text numberOfLines={1} style={{ fontSize: 10 }}>
          {stats.topProject?.name || hero.sublabel}
        </Voltra.Text>
      </Voltra.VStack>
    </Voltra.Link>
  );
};

export const AccessoryInlineWidgetIOS = ({
  stats,
}: {
  stats: WidgetStatsData;
}) => {
  const hero = resolveHeroMetric(stats);
  return (
    <Voltra.Text numberOfLines={1}>
      {`DevPulse · ${hero.value} · ${Math.round(hero.progress * 100)}%`}
    </Voltra.Text>
  );
};
