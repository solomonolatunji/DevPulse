import { AUTH_CONFIG } from '@/constants/auth';
import {
  normalizeTokenResponse,
  parseTokenPayload,
} from '@/utilities/auth-token';
import { encodeBase64 } from '@/utilities/base64';

import { createHttpClient, isSuccessfulStatus, textRequest } from './http';

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  uid: string;
}

const formHeaders = {
  'Content-Type': 'application/x-www-form-urlencoded',
  Accept: 'application/json, application/x-www-form-urlencoded',
};
const authClient = createHttpClient();

export const authApi = {
  /**
   * Exchanges an authorization code for an access token.
   */
  exchangeCodeForToken: async (code: string): Promise<TokenResponse> => {
    const response = await textRequest(authClient, {
      url: AUTH_CONFIG.discovery.tokenEndpoint,
      method: 'POST',
      headers: formHeaders,
      data: new URLSearchParams({
        client_id: AUTH_CONFIG.clientId,
        client_secret: AUTH_CONFIG.clientSecret,
        code,
        grant_type: 'authorization_code',
        redirect_uri: AUTH_CONFIG.redirectUri,
      }).toString(),
    });

    const data = parseTokenPayload(response);

    if (!isSuccessfulStatus(response.status)) {
      throw new Error(
        data.error_description ||
          data.error ||
          `Failed to exchange token (${response.status})`,
      );
    }

    return normalizeTokenResponse(data);
  },

  /**
   * Refreshes the access token using a refresh token.
   */
  refreshToken: async (refreshToken: string): Promise<TokenResponse> => {
    const response = await textRequest(authClient, {
      url: AUTH_CONFIG.discovery.tokenEndpoint,
      method: 'POST',
      headers: formHeaders,
      data: new URLSearchParams({
        client_id: AUTH_CONFIG.clientId,
        client_secret: AUTH_CONFIG.clientSecret,
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
        redirect_uri: AUTH_CONFIG.redirectUri,
      }).toString(),
    });

    const data = parseTokenPayload(response);

    if (!isSuccessfulStatus(response.status)) {
      throw new Error(
        data.error_description ||
          data.error ||
          `Failed to refresh token (${response.status})`,
      );
    }

    return normalizeTokenResponse(data);
  },

  /**
   * Validates an API key by making a simple request.
   */
  validateApiKey: async (key: string): Promise<boolean> => {
    try {
      const response = await textRequest(authClient, {
        url: AUTH_CONFIG.discovery.authorizationEndpoint.replace(
          '/oauth/authorize',
          '/api/v1/users/current',
        ),
        headers: {
          Authorization: `Basic ${encodeBase64(key)}`,
        },
      });
      return isSuccessfulStatus(response.status);
    } catch {
      return false;
    }
  },
};
