import { OAuth2Client } from 'google-auth-library';

export const googleClientId = process.env.GOOGLE_CLIENT_ID || '';
export const googleClient = new OAuth2Client(googleClientId);
