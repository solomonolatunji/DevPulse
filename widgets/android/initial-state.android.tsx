'use no memo';

import type { AndroidWidgetVariants } from '@use-voltra/android';

import { DEFAULT_WIDGET_STATS } from '../shared/widget.constants';
import { buildAndroidWidgetVariants } from './DailyStatsWidgetAndroid';

export const WidgetVariants: AndroidWidgetVariants =
  buildAndroidWidgetVariants(DEFAULT_WIDGET_STATS);

export default WidgetVariants;
