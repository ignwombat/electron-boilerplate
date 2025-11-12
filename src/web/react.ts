import React from 'react';
import combineClasses from '@utils/combineClasses';

declare global {
    var useState: typeof import('react').useState;
    var useEffect: typeof import('react').useEffect;
    var useCallback: typeof import('react').useCallback;
    var useMemo: typeof import('react').useMemo;
    var createContext: typeof import('react').createContext;
    var useContext: typeof import('react').useContext;
    var useRef: typeof import('react').useRef;

    // UI Utils
    var c: typeof import('@utils/combineClasses').default;
}

window.React = React;

window.useState = React.useState;
window.useEffect = React.useEffect;
window.useCallback = React.useCallback;
window.useMemo = React.useMemo;
window.createContext = React.createContext;
window.useContext = React.useContext;
window.useRef = React.useRef;

window.c = combineClasses;