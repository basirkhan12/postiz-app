'use client';

import React, { FC, useCallback, useState } from 'react';
import useSWR from 'swr';
import copy from 'copy-to-clipboard';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { useUser } from '@gitroom/frontend/components/layout/user.context';
import { Button } from '@gitroom/react/form/button';
import { LoadingComponent } from '@gitroom/frontend/components/layout/loading';
import { useToaster } from '@gitroom/react/toaster/toaster';

interface ClientRow {
  id: string;
  name: string;
  createdAt: string;
  ownerEmail: string;
  channels: number;
  members: number;
}

interface Invite {
  url: string;
  email: string;
  expiresAt: string;
}

const useClients = () => {
  const fetch = useFetch();
  return useSWR<ClientRow[]>('/admin/clients', async (url: string) => {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(await res.text());
    }
    return res.json();
  });
};

const InviteForm: FC<{ onCreated: () => void }> = ({ onCreated }) => {
  const fetch = useFetch();
  const toaster = useToaster();
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [invite, setInvite] = useState<Invite | null>(null);

  const create = useCallback(async () => {
    setError('');
    setInvite(null);
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter the client\u2019s email address');
      return;
    }
    if (company.trim().length < 3) {
      setError('Enter the client\u2019s company or name (at least 3 characters)');
      return;
    }
    setLoading(true);
    const res = await fetch('/admin/clients/invite', {
      method: 'POST',
      body: JSON.stringify({ email: email.trim(), company: company.trim() }),
    });
    setLoading(false);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(
        (Array.isArray(body?.message) ? body.message.join(', ') : body?.message) ||
          'Could not create the invite'
      );
      return;
    }
    setInvite(await res.json());
    onCreated();
  }, [email, company, fetch, onCreated]);

  const copyLink = useCallback(() => {
    if (!invite) return;
    copy(invite.url);
    toaster.show('Invite link copied', 'success');
  }, [invite, toaster]);

  return (
    <div className="flex flex-col gap-[12px] rounded-[8px] border border-newTableBorder p-[16px]">
      <div className="text-[16px] font-[600]">Invite a client</div>
      <div className="text-[13px] opacity-70">
        The client gets a workspace of their own. Send them the link; they
        choose their own password. The link works once and expires after 7
        days.
      </div>
      <div className="flex flex-wrap gap-[12px]">
        <input
          className="h-[40px] flex-1 min-w-[220px] rounded-[8px] border border-newTableBorder bg-newBgColorInner px-[12px] text-[14px] outline-none"
          placeholder="Client email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="h-[40px] flex-1 min-w-[220px] rounded-[8px] border border-newTableBorder bg-newBgColorInner px-[12px] text-[14px] outline-none"
          placeholder="Company or client name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <Button onClick={create} loading={loading} className="rounded-[8px]">
          Create invite link
        </Button>
      </div>
      {!!error && <div className="text-red-400 text-[13px]">{error}</div>}
      {!!invite && (
        <div className="flex flex-col gap-[8px] rounded-[8px] bg-newBgColor p-[12px]">
          <div className="text-[13px]">
            Invite for <b>{invite.email}</b>, valid until{' '}
            {new Date(invite.expiresAt).toLocaleString()}:
          </div>
          <div className="flex gap-[8px] items-center">
            <input
              readOnly
              value={invite.url}
              onFocus={(e) => e.target.select()}
              className="h-[36px] flex-1 min-w-0 rounded-[6px] border border-newTableBorder bg-newBgColorInner px-[10px] text-[12px] outline-none"
            />
            <Button onClick={copyLink} className="rounded-[6px]">
              Copy
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export const AdminClientsComponent: FC = () => {
  const user = useUser();
  const { data, isLoading, error, mutate } = useClients();

  if (!user?.isSuperAdmin) {
    return (
      <div className="text-textColor p-[20px]">
        You do not have access to this page.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[16px] text-textColor">
      <div className="text-[20px] font-[600]">Clients</div>
      <InviteForm onCreated={() => mutate()} />
      <div className="text-[16px] font-[600]">Workspaces</div>
      {isLoading ? (
        <LoadingComponent />
      ) : error ? (
        <div className="text-red-400 text-[13px]">Could not load workspaces</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-start opacity-70">
                <th className="text-start p-[8px]">Workspace</th>
                <th className="text-start p-[8px]">Owner</th>
                <th className="text-start p-[8px]">Channels</th>
                <th className="text-start p-[8px]">Members</th>
                <th className="text-start p-[8px]">Created</th>
              </tr>
            </thead>
            <tbody>
              {(data || []).map((row) => (
                <tr key={row.id} className="border-t border-newTableBorder">
                  <td className="p-[8px]">{row.name}</td>
                  <td className="p-[8px]">{row.ownerEmail}</td>
                  <td className="p-[8px]">{row.channels}</td>
                  <td className="p-[8px]">{row.members}</td>
                  <td className="p-[8px]">
                    {new Date(row.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
