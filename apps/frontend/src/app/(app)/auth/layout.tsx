import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { sourceCodeUrl } from '@gitroom/helpers/utils/source.code.url';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white">
            <LogoTextComponent />
            <div className="flex">{children}</div>
            <div className="flex flex-wrap gap-x-[16px] gap-y-[6px] text-[13px] text-[#A3A3A3] pt-[12px]">
              <a className="hover:underline" href="/terms">
                Terms of Service
              </a>
              <a className="hover:underline" href="/privacy">
                Privacy Policy
              </a>
              {!!sourceCodeUrl() && (
                <a
                  className="hover:underline"
                  href={sourceCodeUrl()}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source code
                </a>
              )}
              <span>
                Built on{' '}
                <a
                  className="hover:underline"
                  href="https://github.com/gitroomhq/postiz-app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Postiz
                </a>{' '}
                (AGPL-3.0)
              </span>
            </div>
          </div>
        </div>
        <div className="flex-1 pt-[88px] px-[40px] hidden lg:flex flex-col items-center">
          <div className="max-w-[560px] flex flex-col gap-[24px]">
            <div className="text-[36px] font-[600] leading-[120%]">
              Plan, schedule and publish your social media posts from one place
            </div>
            <ul className="flex flex-col gap-[12px] text-[16px] text-[#C9C9C9] list-disc ps-[20px]">
              <li>
                Connect your own Facebook, Instagram, LinkedIn, YouTube and
                TikTok accounts
              </li>
              <li>Write once, adjust per channel, and see a preview</li>
              <li>Schedule posts on a calendar and see their status</li>
              <li>Disconnect any account at any time</li>
            </ul>
          </div>
        </div>
      </div>
    </MantineWrapper>
  );
}
