"use client";

import { forwardRef, useEffect, useRef, useState } from 'react';
import { Button, type ButtonProps } from './Button.js';

export interface CopyButtonProps extends Omit<ButtonProps, 'type'> {
  text: string;
  successMessage: string;
  errorMessage: string;
  feedbackDuration?: number;
  onCopyError?: (text: string) => void;
}

export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(function CopyButton({
  text, successMessage, errorMessage, feedbackDuration = 2000, onCopyError, onClick, ...props
}, ref) {
  const [status, setStatus] = useState<'success' | 'error'>();
  const attempt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => {
    attempt.current++;
    clearTimeout(timer.current);
  }, []);

  const copy = async (view: Window | null) => {
    const version = ++attempt.current;
    clearTimeout(timer.current);
    setStatus(undefined);
    let result: 'success' | 'error';
    try {
      const clipboard = view?.navigator.clipboard;
      if (!clipboard) throw new Error('Clipboard unavailable');
      await clipboard.writeText(text);
      result = 'success';
    } catch {
      result = 'error';
    }
    if (version !== attempt.current) return;
    setStatus(result);
    timer.current = setTimeout(() => {
      if (version === attempt.current) setStatus(undefined);
    }, feedbackDuration);
    if (result === 'error') onCopyError?.(text);
  };

  return <>
    <Button {...props} ref={ref} type="button" onClick={event => {
      onClick?.(event);
      if (!event.defaultPrevented) void copy(event.currentTarget.ownerDocument.defaultView);
    }} />
    <span className="yyp-copy-status" role="status" aria-atomic="true">
      {status === 'success' ? successMessage : status === 'error' ? errorMessage : ''}
    </span>
  </>;
});
