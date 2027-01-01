import { makeRedirectUri } from 'expo-auth-session';

import { config } from '@/utilities/config';

export const AUTH_CONFIG = {
  clientId: config.WAKATIME_APP_ID,
  clientSecret: config.WAKATIME_APP_SECRET,
  redirectUri: makeRedirectUri({
    scheme: 'devpulse',
    path: 'redirect',
  }),
  scopes: [
    'email',
    'read_stats',
    'read_stats.editors',
    'read_summaries',
    'read_goals',
    'write_goals',
    'read_heartbeats',
    'read_orgs',
    'read_private_leaderboards',
  ],
  discovery: {
    authorizationEndpoint: config.WAKATIME_AUTH_ENDPOINT,
    tokenEndpoint: config.WAKATIME_TOKEN_ENDPOINT,
    revocationEndpoint: config.WAKATIME_REVOCATION_ENDPOINT,
  },
};
