import { t } from '../i18n';
import { theme, toggleTheme } from '../lib/theme';
import {
  vault,
  currentFilePath,
  sidebarOpen,
  backlinksOpen,
  viewMode,
  graphOpen,
  settingsOpen,
  toggleSidebar,
  toggleBacklinks,
} from '../lib/store';
import { SyncStatus } from './SyncStatus';
import type { ViewMode } from '../types';
import { Icon } from './Icon';

interface Props {
  saveStatus: 'clean' | 'dirty' | 'saving' | 'saved';
  onDailyNote: () => void;
}

export function Toolbar({ saveStatus, onDailyNote }: Props) {
  const str = t.value.toolbar;
  const edStr = t.value.editor;

  const statusText =
    saveStatus === 'dirty' ? edStr.unsaved :
    saveStatus === 'saving' ? edStr.saving :
    saveStatus === 'saved' ? edStr.saved : '';

  const statusClass =
    saveStatus === 'dirty' ? 'dirty' :
    saveStatus === 'saving' ? 'saving' :
    saveStatus === 'saved' ? 'saved' : '';

  const vaultName = vault.value?.name || '';
  const filePath = currentFilePath.value || '';
  const parts = filePath.split('/').filter(Boolean);

  return (
    <div class="toolbar">
      <div class="toolbar-left">
        <button
          class={`toolbar-btn${sidebarOpen.value ? ' active' : ''}`}
          title={str.toggleSidebar}
          aria-label={str.toggleSidebar}
          aria-expanded={sidebarOpen.value}
          aria-pressed={sidebarOpen.value}
          onClick={toggleSidebar}
        ><Icon name="menu" /></button>
        <div class="breadcrumb">
          <span>{vaultName}</span>
          {parts.map((part, i) => (
            <span key={i}>
              <span>/</span>
              <span style={i === parts.length - 1 ? 'color: var(--text-primary)' : ''}>
                {part.replace(/\.md$/, '')}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div class="toolbar-center">
        {currentFilePath.value && (
          <>
            <div class="view-mode-group">
              {(['edit', 'split', 'preview'] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  class={`view-mode-btn${viewMode.value === mode ? ' active' : ''}`}
                  aria-pressed={viewMode.value === mode}
                  onClick={() => { viewMode.value = mode; }}
                >
                  {str[`view${mode.charAt(0).toUpperCase() + mode.slice(1)}` as keyof typeof str]}
                </button>
              ))}
            </div>
            {statusText && <span class={`save-status ${statusClass}`}>{statusText}</span>}
          </>
        )}
      </div>

      <div class="toolbar-right">
        <button class="toolbar-btn" title={str.dailyNote} aria-label={str.dailyNote} onClick={onDailyNote}><Icon name="calendar" /></button>
        <button class="toolbar-btn" title={str.toggleGraph} aria-label={str.toggleGraph} onClick={() => { graphOpen.value = true; }}><Icon name="graph" /></button>
        <button
          class={`toolbar-btn${backlinksOpen.value ? ' active' : ''}`}
          title={str.toggleBacklinks}
          aria-label={str.toggleBacklinks}
          aria-expanded={backlinksOpen.value}
          aria-pressed={backlinksOpen.value}
          onClick={toggleBacklinks}
        ><Icon name="link" /></button>
        <div id="txid-auth-mount" style="display:inline-flex" />
        <SyncStatus />
        <button class="toolbar-btn" title={str.settings} aria-label={str.settings} onClick={() => { settingsOpen.value = true; }}><Icon name="settings" /></button>
        <button
          class="toolbar-btn"
          title={theme.value === 'dark' ? str.themeLight : str.themeDark}
          aria-label={theme.value === 'dark' ? str.themeLight : str.themeDark}
          onClick={toggleTheme}
        ><Icon name={theme.value === 'dark' ? 'sun' : 'moon'} /></button>
      </div>
    </div>
  );
}
