'use no memo';

import type { WidgetStatsData } from '../shared/widget.interface';
import { LargeWidgetIOS } from './LargeWidgetIOS';
import {
  AccessoryCircularWidgetIOS,
  AccessoryInlineWidgetIOS,
  AccessoryRectangularWidgetIOS,
} from './LockScreenWidgetsIOS';
import { MediumWidgetIOS } from './MediumWidgetIOS';
import { SmallWidgetIOS } from './SmallWidgetIOS';

export {
  AccessoryCircularWidgetIOS,
  AccessoryInlineWidgetIOS,
  AccessoryRectangularWidgetIOS,
  LargeWidgetIOS,
  MediumWidgetIOS,
  SmallWidgetIOS,
};

export const buildIOSWidgetVariants = (stats: WidgetStatsData) => ({
  systemSmall: <SmallWidgetIOS stats={stats} />,
  systemMedium: <MediumWidgetIOS stats={stats} />,
  systemLarge: <LargeWidgetIOS stats={stats} />,
  accessoryCircular: <AccessoryCircularWidgetIOS stats={stats} />,
  accessoryRectangular: <AccessoryRectangularWidgetIOS stats={stats} />,
  accessoryInline: <AccessoryInlineWidgetIOS stats={stats} />,
});
