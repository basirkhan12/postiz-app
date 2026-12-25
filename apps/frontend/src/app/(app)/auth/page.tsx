import { internalFetch } from '@gitroom/helpers/utils/internal.fetch';
export const dynamic = 'force-dynamic';
import { Register } from '@gitroom/frontend/components/auth/register';
import { Metadata } from 'next';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';
import Link from 'next/link';
import { getT } from '@gitroom/react/translation/get.translation.service.backend';
import { LoginWithOidc } from '@gitroom/frontend/components/auth/login.with.oidc';
export const metadata: Metadata = {
  title: `${isGeneralServerSide() ? 'Ledgivo Social' : 'Gitroom'} Register`,
  description: '',
};
export default async function Auth(params: {
  searchParams: Promise<{ provider: string; invite?: string }>;
}) {
  const t = await getT();
  const inviteToken = (await params?.searchParams)?.invite;
  if (inviteToken) {
    // a client invite from the admin: sign-up for that one email only
    const invite = await (
      await internalFetch(
        `/auth/invite?token=${encodeURIComponent(inviteToken)}`
      )
    )
      .json()
      .catch(() => ({ valid: false }));
    if (!invite?.valid) {
      return (
        <div className="text-center">
          {t(
            'invite_link_invalid',
            'This invite link is invalid or has expired. Ask for a new one.'
          )}
          <br />
          <Link className="underline hover:font-bold" href="/auth/login">
            {t('login_instead', 'Login instead')}
          </Link>
        </div>
      );
    }
    return (
      <Register
        invite={{
          token: inviteToken,
          email: invite.email,
          company: invite.company,
        }}
      />
    );
  }
  if (process.env.DISABLE_REGISTRATION === 'true') {
    const canRegister = (
      await (await internalFetch('/auth/can-register')).json()
    ).register;
    if (!canRegister && !(await params?.searchParams)?.provider) {
      return (
        <>
          <LoginWithOidc />
          <div className="text-center">
            {t('registration_is_disabled', 'Registration is disabled')}
            <br />
            <Link className="underline hover:font-bold" href="/auth/login">
              {t('login_instead', 'Login instead')}
            </Link>
          </div>
        </>
      );
    }
  }
  return <Register />;
}
