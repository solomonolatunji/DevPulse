'use no memo';

import { Voltra } from '@use-voltra/ios';

import { DEEP_LINKS, resolveHeroMetric } from '../shared/widget.constants';
import type { WidgetStatsData } from '../shared/widget.interface';

export const buildLiveActivityVariantsIOS = (stats: WidgetStatsData) => {
  const hero = resolveHeroMetric(stats);
  const accent = stats.theme.primary;
  const projectLabel = stats.activeProject || stats.topProject?.name || 'Coding';

  const lockScreen = (
    <Voltra.Link destination={hero.deepLink}>
      <Voltra.VStack
        style={{
          padding: 16,
          gap: 10,
          backgroundColor: stats.theme.surface,
        }}
      >
        <Voltra.HStack
          style={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Voltra.HStack style={{ alignItems: 'center', gap: 6 }}>
            <Voltra.Symbol
              name="waveform.path.ecg"
              size={14}
              tintColor={accent}
            />
            <Voltra.Text
              numberOfLines={1}
              style={{
                fontSize: 12,
                fontWeight: '700',
                color: stats.theme.text,
              }}
            >
              {projectLabel}
            </Voltra.Text>
          </Voltra.HStack>
          {stats.sessionStartedAtMs ? (
            <Voltra.Timer
              startAtMs={stats.sessionStartedAtMs}
              direction="up"
              textStyle="timer"
              style={{ fontSize: 13, fontWeight: '700', color: accent }}
            />
          ) : (
            <Voltra.Text
              style={{
                fontSize: 18,
                fontWeight: '800',
                color: stats.theme.text,
              }}
            >
              {hero.value}
            </Voltra.Text>
          )}
        </Voltra.HStack>

        <Voltra.LinearProgressView
          value={hero.progress}
          maximumValue={1}
          progressColor={accent}
          trackColor={stats.theme.surfaceSubtle}
          height={6}
          cornerRadius={3}
        />

        <Voltra.HStack
          style={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Voltra.Text
            style={{ fontSize: 11, color: stats.theme.textSecondary }}
          >
            {hero.sublabel}
          </Voltra.Text>
          <Voltra.Link destination={DEEP_LINKS.dailyStats}>
            <Voltra.Text
              style={{ fontSize: 11, fontWeight: '700', color: accent }}
            >
              Open Stats →
            </Voltra.Text>
          </Voltra.Link>
        </Voltra.HStack>
      </Voltra.VStack>
    </Voltra.Link>
  );

  return {
    lockScreen,
    island: {
      minimal: (
        <Voltra.Symbol name="waveform.path.ecg" size={14} tintColor={accent} />
      ),
      compact: {
        leading: (
          <Voltra.Symbol
            name="waveform.path.ecg"
            size={14}
            tintColor={accent}
          />
        ),
        trailing: (
          <Voltra.Text
            style={{ fontSize: 11, fontWeight: '700', color: '#FFFFFF' }}
          >
            {hero.value}
          </Voltra.Text>
        ),
      },
      expanded: {
        leading: (
          <Voltra.HStack style={{ alignItems: 'center', gap: 5 }}>
            <Voltra.Symbol
              name="waveform.path.ecg"
              size={14}
              tintColor={accent}
            />
            <Voltra.Text
              numberOfLines={1}
              style={{ fontSize: 12, fontWeight: '700', color: '#FFFFFF' }}
            >
              {projectLabel}
            </Voltra.Text>
          </Voltra.HStack>
        ),
        trailing: (
          <Voltra.Text
            style={{ fontSize: 14, fontWeight: '800', color: accent }}
          >
            {hero.value}
          </Voltra.Text>
        ),
        bottom: (
          <Voltra.VStack style={{ gap: 6, paddingTop: 4 }}>
            <Voltra.LinearProgressView
              value={hero.progress}
              maximumValue={1}
              progressColor={accent}
              trackColor="rgba(255,255,255,0.2)"
              height={5}
              cornerRadius={3}
            />
            <Voltra.Text style={{ fontSize: 11, color: '#CBD5E1' }}>
              {hero.sublabel}
            </Voltra.Text>
          </Voltra.VStack>
        ),
      },
    },
  };
};
