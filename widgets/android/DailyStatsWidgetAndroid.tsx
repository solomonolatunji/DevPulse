'use no memo';

import type { AndroidWidgetVariants } from '@use-voltra/android';

import type { WidgetStatsData } from '../shared/widget.interface';
import { CompactWidgetAndroid } from './CompactWidgetAndroid';
import { LargeWidgetAndroid } from './LargeWidgetAndroid';
import { WideWidgetAndroid } from './WideWidgetAndroid';

export { CompactWidgetAndroid, LargeWidgetAndroid, WideWidgetAndroid };

export const buildAndroidWidgetVariants = (
  stats: WidgetStatsData,
): AndroidWidgetVariants => [
  {
    size: { width: 170, height: 170 },
    content: <CompactWidgetAndroid stats={stats} />,
  },
  {
    size: { width: 330, height: 170 },
    content: <WideWidgetAndroid stats={stats} />,
  },
  {
    size: { width: 330, height: 330 },
    content: <LargeWidgetAndroid stats={stats} />,
  },
];
