'use client';

import React from 'react';
import { MODES } from '../ui-shared';
import type { ToolState } from '../types';

function useMacKey(): string {
  const [isMac, setIsMac] = React.useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- mounting guard to avoid hydration mismatch
  React.useEffect(() => setIsMac(/Mac|iPod|iPhone|iPad/.test(navigator.platform)), []);
  return isMac ? '⌘' : 'Ctrl';
}

interface SidebarProps {
  state: ToolState;
  onChange: (next: ToolState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ state }) => {
  const modKey = useMacKey();
  return (
    <div
      className="p-4 space-y-6 text-sm overflow-y-auto h-full"
      data-testid="business-days-sidebar"
    >
      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Modes</h3>
        <ul className="space-y-1 text-xs text-gray-700 dark:text-gray-300">
          {MODES.map((mode) => (
            <li key={mode.value} className="flex justify-between gap-2">
              <span>{mode.label}</span>
              <span className="text-gray-500 dark:text-gray-400">{mode.hint}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Saved results</h3>
        <p className="text-xs text-gray-600 dark:text-gray-300" data-testid="sidebar-history-count">
          {state.history.length} entr{state.history.length === 1 ? 'y' : 'ies'} in history
          {state.history.length > 0 ? ' (newest first)' : ''}
        </p>
      </div>

      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Business day rules</h3>
        <ul className="space-y-1 text-xs text-gray-700 dark:text-gray-300">
          <li>Count mode includes both end dates unless you uncheck the end-date option.</li>
          <li>Add / subtract always lands on a business day in the movement direction.</li>
          <li>
            Holiday presets cover fixed-date regional holidays; add custom dates below the
            selectors.
          </li>
        </ul>
      </div>

      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Shortcuts</h3>
        <ul className="space-y-1 text-xs text-gray-700 dark:text-gray-300">
          <li>
            <kbd>{modKey}</kbd>
            <span className="mx-1">+</span>
            <kbd>B</kbd> — Toggle sidebar
          </li>
          <li>
            <kbd>{modKey}</kbd>
            <span className="mx-1">+</span>
            <kbd>Shift</kbd>
            <span className="mx-1">+</span>
            <kbd>?</kbd> — Show all shortcuts
          </li>
        </ul>
      </div>

      <div>
        <h3 className="mb-2 font-medium text-gray-900 dark:text-gray-100">Share</h3>
        <p className="text-xs text-gray-700 dark:text-gray-300">
          Use the toolbar share button to create a URL containing the current inputs; open it to
          restore this calculation.
        </p>
      </div>
    </div>
  );
};
