'use no memo';

import type { WidgetVariants as VoltraWidgetVariants } from '@use-voltra/ios';

import { DEFAULT_WIDGET_STATS } from '../shared/widget.constants';
import { buildIOSWidgetVariants } from './DailyStatsWidgetIOS';

export const WidgetVariants: VoltraWidgetVariants =
  buildIOSWidgetVariants(DEFAULT_WIDGET_STATS);

export default WidgetVariants;
