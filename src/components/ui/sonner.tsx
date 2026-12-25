'use client';

import { Toaster as Sonner, type ToasterProps } from 'sonner';

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            'rounded-sm border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-md shadow-md',
          title: 'font-medium text-light-on-surface',
          description: 'text-light-on-surface-variant',
        },
      }}
      {...props}
    />
  );
}
