import React from 'react';

export const LogoTextComponent = () => {
  return (
    <div className="flex items-center gap-[10px]">
      <img
        src="/ledgivo-mark.png"
        alt=""
        width={32}
        height={32}
        className="rounded-[8px]"
      />
      <span className="text-[20px] font-[600] tracking-[-0.2px]">
        Ledgivo Social
      </span>
    </div>
  );
};
