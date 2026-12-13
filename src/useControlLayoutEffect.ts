import { useEffect, useLayoutEffect } from 'react';

export const useControlLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
