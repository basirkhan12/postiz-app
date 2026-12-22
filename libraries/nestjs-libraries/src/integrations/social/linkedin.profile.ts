// Reads the signed-in LinkedIn member through /v2/me (r_basicprofile).
// Apps with the Community Management API cannot add "Sign In with LinkedIn
// using OpenID Connect", so the openid/profile scopes and /v2/userinfo are
// not available to them. The /v2/me id is the same member id that
// /v2/userinfo returns as `sub`, so existing channels keep their ids.
export interface LinkedinProfile {
  id: string;
  name: string;
  picture: string;
  username: string;
}

const PROFILE_URL =
  'https://api.linkedin.com/v2/me?projection=(id,localizedFirstName,localizedLastName,vanityName,profilePicture(displayImage~:playableStreams))';

export const linkedinProfilePicture = (me: any): string => {
  const elements: any[] =
    me?.profilePicture?.['displayImage~']?.elements ?? [];
  // the last element is the largest size
  for (let i = elements.length - 1; i >= 0; i--) {
    const url = elements[i]?.identifiers?.[0]?.identifier;
    if (typeof url === 'string' && url) {
      return url;
    }
  }
  return '';
};

export const parseLinkedinProfile = (me: any): LinkedinProfile => ({
  id: typeof me?.id === 'string' ? me.id : '',
  name: [me?.localizedFirstName, me?.localizedLastName]
    .filter((p) => typeof p === 'string' && p.trim())
    .join(' '),
  picture: linkedinProfilePicture(me),
  username: typeof me?.vanityName === 'string' ? me.vanityName : '',
});

export const fetchLinkedinProfile = async (
  accessToken: string
): Promise<LinkedinProfile> => {
  const response = await fetch(PROFILE_URL, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  return parseLinkedinProfile(await response.json().catch(() => ({})));
};
