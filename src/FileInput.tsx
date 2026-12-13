"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { ensureStyles } from './ensurePrimitivesStyles.js';
import { useControlLayoutEffect } from './useControlLayoutEffect.js';

const fileNames = (input: HTMLInputElement) => Array.from(input.files ?? [], file => file.name).join(', ');

export interface FileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>,
  'children' | 'defaultValue' | 'onCancel' | 'type' | 'value'> {
  chooseLabel?: string;
  replaceLabel?: string;
  emptyText?: string;
  icon?: ReactNode;
  /** Change the key to clear the native selection without remounting or moving focus. */
  resetKey?: string | number;
  /** Treat choosing the same file again as a new selection where native cancel is supported. */
  allowReselect?: boolean;
  onCancel?: (event: Event) => void;
}

export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(function FileInput({
  chooseLabel = 'Choose file', replaceLabel = chooseLabel, emptyText = 'No file selected',
  icon, resetKey, allowReselect = false, className = '', onCancel, onChange, onClick, ...props
}, ref) {
  const input = useRef<HTMLInputElement>(null);
  const previousFiles = useRef<FileList | null>(null);
  const lastReset = useRef(resetKey);
  const [names, setNames] = useState('');
  useImperativeHandle(ref, () => input.current!, []);
  useEffect(ensureStyles, []);

  useEffect(() => {
    const control = input.current!;
    function cancel(event: Event) {
      if (previousFiles.current) control.files = previousFiles.current;
      previousFiles.current = null;
      onCancel?.(event);
    }
    control.addEventListener('cancel', cancel);
    return () => control.removeEventListener('cancel', cancel);
  }, [onCancel]);

  useEffect(() => {
    const control = input.current!;
    const doc = control.ownerDocument;
    const view = doc.defaultView;
    let frame: number | undefined;
    function reset(event: Event) {
      if (event.target !== control.form) return;
      if (frame !== undefined) view?.cancelAnimationFrame(frame);
      frame = view?.requestAnimationFrame(() => {
        if (!event.defaultPrevented) {
          previousFiles.current = null;
          setNames(fileNames(control));
        }
      });
    }
    doc.addEventListener('reset', reset, true);
    return () => {
      doc.removeEventListener('reset', reset, true);
      if (frame !== undefined) view?.cancelAnimationFrame(frame);
    };
  }, []);

  useControlLayoutEffect(() => {
    if (resetKey === lastReset.current) return;
    lastReset.current = resetKey;
    input.current!.value = '';
    previousFiles.current = null;
    setNames('');
  }, [resetKey]);

  return <span className={`yyp-file ${className}`}>
    <input {...props} ref={input} type="file" className="yyp-file-native"
      onClick={event => {
        onClick?.(event);
        const control = event.currentTarget;
        const Transfer = control.ownerDocument.defaultView?.DataTransfer;
        if (!event.defaultPrevented && allowReselect && 'oncancel' in control && Transfer && control.files?.length) {
          // Clearing the input can also empty the FileList returned by its getter.
          const snapshot = new Transfer();
          for (const file of control.files) snapshot.items.add(file);
          previousFiles.current = snapshot.files;
          control.value = '';
        }
      }}
      onChange={event => {
        const control = event.currentTarget;
        if (previousFiles.current && !control.files?.length) {
          control.files = previousFiles.current;
          previousFiles.current = null;
          return;
        }
        previousFiles.current = null;
        setNames(fileNames(control));
        onChange?.(event);
      }} />
    <span className="yyp-file-surface" aria-hidden="true">
      {icon != null && <span className="yyp-file-icon">{icon}</span>}
      <span className="yyp-file-name">{names || emptyText}</span>
      <span className="yyp-file-action">{names ? replaceLabel : chooseLabel}</span>
    </span>
  </span>;
});
