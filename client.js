window.__ModuleLoader__.load({
  id: 'dsh-model-favorites',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;

    const NS = 'modelFavorites';
    const STORAGE_KEY = 'dsh-model-favorites/v1';
    const FAVORITES_GROUP_ID = '__dsh_model_favorites__';
    const STYLE_ID = 'dsh-model-favorites';
    // 已收藏模型的提示里显示的套餐名：只列订阅制套餐供应商，其它供应商不追加任何后缀。
    // 改套餐名或新增供应商时改这张表和下面的 zh / en 词典即可。
    const PLAN_LABEL_KEYS = {
      'deepseek-account': 'provider.account',
      'minimax-cn': 'plan.minimax-cn',
      'opencode-go': 'plan.opencode-go',
      'qwen-token-plan-cn': 'plan.qwen-token-plan-cn',
    };

    const zh = {
      'provider.account': 'DeepSeek 账号',
      'plan.minimax-cn': 'MiniMax Plan',
      'plan.opencode-go': 'OpenCode Go',
      'plan.qwen-token-plan-cn': '千问 Token Plan',
      'trigger.fallback': '请选择模型',
      'trigger.loading': '正在加载模型…',
      'trigger.selectAria': '请选择模型',
      'trigger.aria': '选择模型，当前 {model}',
      'trigger.ariaEffort': '选择模型，当前 {model}，推理等级 {effort}',
      'menu.aria': '模型与推理等级',
      'menu.model': '模型',
      'menu.effort': '推理等级',
      'effort.providerDefault': 'Default',
      'status.loading': '正在刷新模型列表…',
      'error.action': '模型操作失败：{message}',
      'error.sessionInUse': '当前会话已被占用，可能是其他正在运行的 DSH 导致的（如其他 dsh web、桌面端），请退出其他正在运行的 DSH 后重试。',
      'action.reload': '重新加载',
      'action.dismiss': '关闭',
      'warning.groupLoad': '{name} 加载失败：{message}',
      'search.placeholder': '搜索模型…',
      'search.clear': '清除搜索',
      'search.empty': '没有匹配的模型。',
      'empty.models': '暂无可用模型',
      'empty.efforts': '当前模型未提供推理等级。',
      'favorites.group': '常用模型',
      'favorite.add': '收藏 {model}',
      'favorite.remove': '取消收藏 {model}',
    };
    const en = {
      'provider.account': 'DeepSeek Account',
      'plan.minimax-cn': 'MiniMax Plan',
      'plan.opencode-go': 'OpenCode Go',
      'plan.qwen-token-plan-cn': 'Qwen Token Plan',
      'trigger.fallback': 'Select model',
      'trigger.loading': 'Loading models…',
      'trigger.selectAria': 'Select model',
      'trigger.aria': 'Select model, current {model}',
      'trigger.ariaEffort': 'Select model, current {model}, reasoning effort {effort}',
      'menu.aria': 'Model and reasoning effort',
      'menu.model': 'Model',
      'menu.effort': 'Effort',
      'effort.providerDefault': 'Default',
      'status.loading': 'Refreshing model list…',
      'error.action': 'Model operation failed: {message}',
      'error.sessionInUse': 'This session is already in use, possibly by another running DSH instance (such as dsh web or the desktop app). Quit other running DSH instances and try again.',
      'action.reload': 'Reload',
      'action.dismiss': 'Dismiss',
      'warning.groupLoad': '{name} failed to load: {message}',
      'search.placeholder': 'Search models…',
      'search.clear': 'Clear search',
      'search.empty': 'No matching models.',
      'empty.models': 'No models available.',
      'empty.efforts': 'This model provides no reasoning effort levels.',
      'favorites.group': 'Favorites',
      'favorite.add': 'Favorite {model}',
      'favorite.remove': 'Unfavorite {model}',
    };

    const CSS = `
.dmf-root{min-width:0;position:relative}
.dmf-trigger{anchor-name:var(--dsh-model-anchor);border-radius:var(--dsw-radius-sm);min-width:0;max-width:360px;height:28px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:4px;padding:0 4px 0 8px;font-size:13px;font-weight:400;line-height:20px;display:flex}
@media (hover:hover){.dmf-trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}
.dmf-trigger:focus-visible:not([data-selection-focus]){box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary))}
.dmf-trigger:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}
.dmf-triggerLabel{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}
.dmf-triggerEffort{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-caption);flex-shrink:1000;overflow:hidden}
.dmf-triggerIcon{display:var(--dsh-composer-model-icon-display,none);flex:none}
.dmf-triggerLabel,.dmf-triggerEffort{display:var(--dsh-composer-model-text-display,block)}
.dmf-chevron{color:var(--dsw-alias-label-caption);flex:none;transition:transform .12s}
.dmf-chevronOpen{transform:rotate(180deg)}
.dmf-menu{box-sizing:border-box;position-anchor:var(--dsh-model-anchor);top:max(12px,var(--dsh-frame-overlay-top,12px));left:12px;right:anchor(right);bottom:calc(anchor(top) + 8px);z-index:1100;--dsw-elevation-stroke-color:var(--dsw-alias-border-l1);width:fit-content;min-width:min(240px,100vw - 24px);max-width:min(420px,100vw - 24px);height:fit-content;max-height:min(360px,100dvh - 96px);box-shadow:var(--dsw-elevation-prominent);color:var(--dsw-alias-label-primary);background:var(--dsw-specific-menu);backdrop-filter:var(--dsw-menu-backdrop-filter);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2);border:0;border-radius:var(--dsw-radius-lg);flex-direction:column;place-self:safe end;margin:0;padding:4px;display:flex;position:fixed;overflow:hidden}
.dmf-status,.dmf-empty{color:var(--dsw-alias-label-tertiary);padding:8px;font-size:12px;line-height:18px}
.dmf-error,.dmf-warning{border-radius:8px;background:var(--dsw-alias-interactive-bg-hover-danger,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-state-error-primary);justify-content:space-between;align-items:flex-start;gap:6px;margin-bottom:3px;padding:6px 7px;font-size:11px;line-height:16px;display:flex}
.dmf-warning{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-state-warn-primary)}
.dmf-retry{color:inherit;font:inherit;cursor:pointer;background:0 0;border:none;flex:none;padding:0;font-weight:600}
.dmf-searchRow{flex-shrink:0;margin:2px 0 3px;position:relative}
.dmf-search{box-sizing:border-box;width:100%;border-radius:8px;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);outline:none;height:30px;padding:5px 32px 5px 7px;color:var(--dsw-alias-label-primary);font-size:12px;line-height:18px;display:block}
.dmf-search:focus{border-color:var(--dsw-alias-brand-primary)}
.dmf-search::placeholder{color:var(--dsw-alias-label-tertiary)}
@media (pointer:coarse){.dmf-search{font-size:16px}}
.dmf-searchClear{corner-shape:round;width:24px;height:24px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:50%;justify-content:center;align-items:center;padding:0;display:inline-flex;position:absolute;top:50%;right:4px;transform:translateY(-50%)}
.dmf-searchClear:focus-visible{background:var(--dsw-alias-interactive-bg-hover);outline:none}
@media (hover:hover){.dmf-searchClear:hover{background:var(--dsw-alias-interactive-bg-hover);outline:none}}
.dmf-searchClear:disabled{opacity:.5;cursor:default}
.dmf-groups{min-height:0;overflow:hidden auto;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-border-l2) transparent}
.dmf-groups[hidden]{display:none}
.dmf-groupLabel{padding:4px 8px 2px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.dmf-row{display:flex;align-items:center;gap:2px;min-width:0;border-radius:8px}
.dmf-option{box-sizing:border-box;border-radius:8px;width:auto;min-width:0;flex:1;min-height:34px;color:inherit;text-align:left;cursor:pointer;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:5px 7px;display:flex}
.dmf-option:focus-visible,.dmf-optionActive:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
@media (hover:hover){.dmf-row:hover .dmf-option:not(:disabled),.dmf-row[data-highlighted] .dmf-option:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}
.dmf-option:disabled{color:var(--dsw-alias-label-dimmed,var(--dsw-alias-label-tertiary));cursor:default}
.dmf-optionCopy{flex-direction:column;flex:1;min-width:0;display:flex}
.dmf-modelName{color:inherit;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:400;line-height:18px;overflow:hidden}
.dmf-badgedName{vertical-align:baseline;white-space:nowrap;align-items:center;gap:4px;max-width:100%;display:inline-flex}
.dmf-badgedNameText{text-overflow:ellipsis;min-width:0;overflow:hidden}
.dmf-badge{flex:none;font-size:10px;line-height:16px;padding:0 4px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);white-space:nowrap}
.dmf-star{box-sizing:border-box;display:grid;place-items:center;flex:none;width:28px;height:34px;margin:0;padding:0;border:none;border-radius:8px;background:0 0;color:var(--dsw-alias-label-tertiary);cursor:pointer;outline:none}
.dmf-star:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}
@media (hover:hover){.dmf-star:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}}
.dmf-star[aria-pressed="true"]{color:var(--dsw-alias-state-warn-primary)}
.dmf-star[aria-pressed="true"]:hover:not(:disabled){color:var(--dsw-alias-state-warn-primary)}
.dmf-star:disabled{cursor:default;opacity:.6}
.dmf-check{color:var(--dsw-alias-label-primary);flex:0 0 14px;place-items:center;display:grid}
.dmf-check svg{width:14px;height:14px}
.dmf-cell{box-sizing:border-box;border-radius:8px;width:auto;min-width:100%;height:34px;color:var(--dsw-alias-label-primary);cursor:pointer;text-align:left;background:0 0;border:none;outline:none;align-items:center;gap:6px;padding:0 8px;font-size:13px;line-height:20px;display:flex}
.dmf-cell:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}
@media (hover:hover){.dmf-cell:hover{background:var(--dsw-alias-interactive-bg-hover)}}
.dmf-cellLabel{white-space:nowrap;flex:none}
.dmf-cellValue{text-overflow:ellipsis;white-space:nowrap;text-align:right;min-width:0;color:var(--dsw-alias-label-tertiary);flex:auto;overflow:hidden}
.dmf-cellChevron{width:12px;height:12px;color:var(--dsw-alias-menu-icon,var(--dsw-alias-label-tertiary));flex:none}
.dmf-spinner{display:inline-block;width:12px;height:12px;box-sizing:border-box;border-radius:50%;border:1.5px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-brand-primary);animation:dmf-spin .8s linear infinite;flex:none}
@keyframes dmf-spin{to{transform:rotate(360deg)}}
`;

    function cx() {
      let out = '';
      for (let i = 0; i < arguments.length; i += 1) {
        const part = arguments[i];
        if (part) out += (out ? ' ' : '') + part;
      }
      return out;
    }

    function installStyles() {
      if (typeof document === 'undefined') return;
      if (document.querySelector('style[data-plugin-css=' + JSON.stringify(STYLE_ID) + ']') !== null) return;
      const style = document.createElement('style');
      style.dataset.plugin = 'dsh-model-favorites';
      style.dataset.pluginCss = STYLE_ID;
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    // 随模块加载注入，避免效果作用域重建时短暂丢样式回退成原生按钮。
    installStyles();

    function orderModelProviders(groups) {
      const rank = (id) => (id === 'deepseek-account' ? 0 : id === 'deepseek-official' ? 1 : 2);
      return [...groups].sort((left, right) => rank(left.id) - rank(right.id));
    }

    function modelKey(providerId, modelId) {
      return providerId + '/' + modelId;
    }

    function readFavorites() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw === null) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        const seen = new Set();
        const result = [];
        for (const item of parsed) {
          if (typeof item !== 'string' || seen.has(item)) continue;
          seen.add(item);
          result.push(item);
        }
        return result;
      } catch (error) {
        return [];
      }
    }

    function writeFavorites(list) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      } catch (error) {
        /* Storage unavailable: favorites stay in memory for this page only. */
      }
    }

    function rankModels(models, query) {
      if (query === '') return models;
      const needle = query.toLowerCase();
      const scored = [];
      for (let index = 0; index < models.length; index += 1) {
        const model = models[index];
        const name = String(model.name ?? '').toLowerCase();
        const id = String(model.id ?? '').toLowerCase();
        let score;
        if (name === needle) score = 0;
        else if (name.startsWith(needle)) score = 1;
        else if (name.includes(needle)) score = 2;
        else if (id.includes(needle)) score = 3;
        else continue;
        scored.push({ model, score, index });
      }
      scored.sort((left, right) => left.score - right.score || left.index - right.index);
      return scored.map((entry) => entry.model);
    }

    function Icon({ name, size, className }) {
      const px = size ?? 16;
      const common = {
        xmlns: 'http://www.w3.org/2000/svg',
        width: px,
        height: px,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false,
        className,
      };
      switch (name) {
        case 'chevron-down':
          return h('svg', common, h('path', { d: 'M6 9l6 6 6-6' }));
        case 'chevron-right':
          return h('svg', common, h('path', { d: 'M9 6l6 6-6 6' }));
        case 'check':
          return h('svg', common, h('path', { d: 'M5 12.5l4.2 4.2L19 6.8' }));
        case 'close':
          return h('svg', common, h('path', { d: 'M6 6l12 12M18 6L6 18' }));
        case 'data':
          return h(
            'svg',
            common,
            h('ellipse', { cx: 12, cy: 5.5, rx: 7.5, ry: 2.8 }),
            h('path', { d: 'M4.5 5.5v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6' }),
            h('path', { d: 'M4.5 11.5v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6' }),
          );
        case 'star':
          return h('svg', common, h('path', { d: 'M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17.1 6.6 20l1.1-6.1L3.2 9.6l6.1-.8L12 3.2z' }));
        case 'star-filled':
          return h(
            'svg',
            { ...common, fill: 'currentColor', stroke: 'none' },
            h('path', { d: 'M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17.1 6.6 20l1.1-6.1L3.2 9.6l6.1-.8L12 3.2z' }),
          );
        default:
          return null;
      }
    }

    function Spinner() {
      return h('span', { className: 'dmf-spinner', 'aria-hidden': true });
    }

    function ModelSelect({ locked, available, directory, load, select, resolveText, t }) {
      const state = React.useSyncExternalStore(
        (listener) => directory.subscribe(listener),
        () => directory.getSnapshot(),
      );
      const [open, setOpen] = React.useState(false);
      const [pane, setPane] = React.useState('root');
      const [query, setQuery] = React.useState('');
      const [highlightedIndex, setHighlightedIndex] = React.useState(null);
      const [selectionFocus, setSelectionFocus] = React.useState(false);
      const [favorites, setFavorites] = React.useState(readFavorites);
      const lastActionRef = React.useRef('load');
      const [actionError, setActionError] = React.useState(null);
      const rootRef = React.useRef(null);
      const triggerRef = React.useRef(null);
      const searchRef = React.useRef(null);
      const menuRef = React.useRef(null);
      const itemRefs = React.useRef([]);
      const id = React.useId();
      const anchorStyle = { '--dsh-model-anchor': '--dsh-model-' + id.replaceAll(':', '') };
      const accountProviderName = t('provider.account');

      const providerGroups = React.useMemo(
        () =>
          orderModelProviders(state.groups).map((group) => ({
            ...group,
            provider: {
              id: group.id,
              name: group.id === 'deepseek-account' ? accountProviderName : group.name,
            },
          })),
        [state.groups, accountProviderName],
      );

      const choices = React.useMemo(
        () =>
          providerGroups.flatMap((group) =>
            group.models.map((model) => ({
              group,
              model,
              selection: {
                provider: group.id,
                model: model.id,
                ...(model.reasoning?.defaultEffort === undefined ? {} : { reasoningEffort: model.reasoning.defaultEffort }),
              },
            })),
          ),
        [providerGroups],
      );

      const favoriteSet = React.useMemo(() => new Set(favorites), [favorites]);

      const menuGroups = React.useMemo(() => {
        if (favorites.length === 0) return providerGroups;
        const byKey = new Map();
        for (const group of providerGroups) {
          for (const model of group.models) {
            byKey.set(modelKey(group.id, model.id), { provider: group.provider, model });
          }
        }
        const pinned = [];
        for (const key of favorites) {
          const hit = byKey.get(key);
          if (hit === undefined) continue;
          pinned.push({ ...hit.model, dmfProvider: hit.provider });
        }
        if (pinned.length === 0) return providerGroups;
        const label = t('favorites.group');
        return [
          {
            id: FAVORITES_GROUP_ID,
            name: label,
            provider: { id: FAVORITES_GROUP_ID, name: label },
            models: pinned,
          },
          ...providerGroups,
        ];
      }, [providerGroups, favorites, t]);

      const showSearch = choices.length > 4;

      const filteredGroups = React.useMemo(
        () =>
          menuGroups
            .map((group) => ({
              ...group,
              models: rankModels(group.models, showSearch ? query.trim() : ''),
            }))
            .filter((group) => group.models.length > 0),
        [menuGroups, query, showSearch],
      );

      const visibleModels = React.useMemo(
        () =>
          filteredGroups.flatMap((group) =>
            group.models.map((model) => ({
              provider: (model.dmfProvider ?? group.provider).id,
              model: model.id,
            })),
          ),
        [filteredGroups],
      );

      const currentVisibleIndex = visibleModels.findIndex(
        (model) => model.provider === state.current?.provider && model.model === state.current?.model,
      );
      const activeModelIndex = Math.min(
        highlightedIndex ?? Math.max(0, currentVisibleIndex),
        visibleModels.length - 1,
      );

      const currentChoice =
        state.current === null
          ? undefined
          : choices.find(
              (choice) =>
                choice.selection.provider === state.current?.provider && choice.selection.model === state.current.model,
            );
      const reasoning = currentChoice?.model.reasoning;
      const effectiveEffort = state.current?.reasoningEffort ?? reasoning?.defaultEffort;
      const effortLabel =
        currentChoice === undefined
          ? undefined
          : reasoning === undefined
            ? state.retainedEffort
            : effectiveEffort === undefined
              ? t('effort.providerDefault')
              : (reasoning.efforts.find((level) => level.id === effectiveEffort)?.name ?? effectiveEffort);

      const effortChoices = React.useMemo(
        () =>
          reasoning === undefined
            ? []
            : [
                ...(reasoning.defaultEffort === undefined
                  ? [{ key: 'provider-default', effort: undefined, label: t('effort.providerDefault') }]
                  : []),
                ...reasoning.efforts.map((effort) => ({
                  key: 'effort:' + effort.id,
                  effort: effort.id,
                  label: effort.name,
                })),
              ],
        [reasoning, t],
      );

      const pending = state.pending;
      const busy = pending !== null;

      const reload = () => {
        lastActionRef.current = 'load';
        setActionError(null);
        load();
      };

      React.useEffect(() => {
        if (!open) return undefined;
        const closeOutside = (event) => {
          if (rootRef.current?.contains(event.target) === true) return;
          if (menuRef.current?.contains(event.target) === true) return;
          setOpen(false);
        };
        document.addEventListener('mousedown', closeOutside);
        return () => document.removeEventListener('mousedown', closeOutside);
      }, [open]);

      React.useLayoutEffect(() => {
        if (!showSearch) {
          setQuery('');
          setHighlightedIndex(null);
        }
      }, [showSearch]);

      React.useEffect(() => {
        if (typeof window === 'undefined') return undefined;
        const onStorage = (event) => {
          if (event.key !== STORAGE_KEY) return;
          setFavorites(readFavorites());
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
      }, []);

      const paneFocus = React.useRef(null);
      const previousShowSearch = React.useRef(showSearch);

      React.useEffect(() => {
        const changedSearchMode = previousShowSearch.current !== showSearch;
        previousShowSearch.current = showSearch;
        const intent = paneFocus.current ?? (changedSearchMode && pane === 'model' ? 'drill' : null);
        paneFocus.current = null;
        if (!open || intent === null) return;
        if (intent === 'drill') {
          if (pane === 'model' && showSearch && !isMobileDevice()) {
            searchRef.current?.focus();
            return;
          }
          const target =
            menuRef.current?.querySelector('[role="menuitemradio"][aria-checked="true"]:not([disabled])') ??
            itemRefs.current.find((item) => item != null && !item.disabled) ??
            triggerRef.current;
          target?.focus();
          return;
        }
        const cell = itemRefs.current[intent === 'effort' ? 1 : 0];
        (cell != null && !cell.disabled ? cell : triggerRef.current)?.focus();
      }, [open, pane, showSearch]);

      React.useLayoutEffect(() => {
        if (open && pane === 'model' && activeModelIndex >= 0) {
          itemRefs.current[activeModelIndex]?.scrollIntoView({ block: 'nearest' });
        }
      }, [open, pane, activeModelIndex, visibleModels]);

      if (!available) return null;

      const show = () => {
        setSelectionFocus(false);
        triggerRef.current?.focus();
        setQuery('');
        setHighlightedIndex(null);
        setFavorites(readFavorites());
        setActionError(null);
        if (currentChoice === undefined) paneFocus.current = 'drill';
        setPane(currentChoice === undefined ? 'model' : 'root');
        setOpen(true);
        lastActionRef.current = 'load';
        load();
      };

      const changeQuery = (next) => {
        setQuery(next);
        setHighlightedIndex(0);
      };
      const close = (restoreFocus = false) => {
        setOpen(false);
        setPane('root');
        if (restoreFocus) {
          queueMicrotask(() => {
            triggerRef.current?.focus();
          });
        }
      };
      const closeAfterSelection = () => {
        setSelectionFocus(true);
        close(true);
      };
      const drill = (next) => {
        setQuery('');
        setHighlightedIndex(null);
        paneFocus.current = 'drill';
        setPane(next);
      };
      const back = (from) => {
        paneFocus.current = from;
        setPane('root');
      };

      const moveFocus = (offset) => {
        const items = Array.from(
          menuRef.current?.querySelectorAll(
            'button[role="menuitem"]:not([disabled]), button[role="menuitemradio"]:not([disabled]), button[role="switch"]:not([disabled])',
          ) ?? [],
        );
        if (items.length === 0) return;
        const active = items.findIndex((item) => item === document.activeElement);
        items[active === -1 ? (offset > 0 ? 0 : items.length - 1) : (active + offset + items.length) % items.length]?.focus();
      };

      const onRootKeyDown = (event) => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          if (pane !== 'root' && currentChoice !== undefined) back(pane);
          else close(true);
          return;
        }
        if (!open) return;
        if (pane === 'model' && showSearch && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
          event.preventDefault();
          if (!busy && visibleModels.length > 0) {
            setHighlightedIndex((activeModelIndex + (event.key === 'ArrowDown' ? 1 : -1) + visibleModels.length) % visibleModels.length);
            searchRef.current?.focus();
          }
          return;
        }
        if (
          pane === 'model' &&
          showSearch &&
          event.target instanceof HTMLInputElement &&
          (event.key === 'Enter' || (event.key === 'Tab' && !event.shiftKey))
        ) {
          if (event.key === 'Tab' && visibleModels.length === 0) return;
          event.preventDefault();
          const highlighted = visibleModels[activeModelIndex];
          if (!busy && highlighted !== undefined) choose(highlighted);
          return;
        }
        if (event.key === 'Tab') {
          if (event.shiftKey) {
            event.preventDefault();
            if (pane !== 'root' && currentChoice !== undefined) back(pane);
            else close(true);
            return;
          }
          const focused = document.activeElement;
          const rows = Array.from(
            menuRef.current?.querySelectorAll(
              'button[role="menuitem"]:not([disabled]), button[role="menuitemradio"]:not([disabled]), button[role="switch"]:not([disabled])',
            ) ?? [],
          );
          if (focused instanceof HTMLButtonElement && rows.includes(focused)) {
            event.preventDefault();
            focused.click();
            return;
          }
          if (focused !== triggerRef.current) return;
          event.preventDefault();
          if (pane === 'model' && showSearch) {
            setHighlightedIndex(null);
            searchRef.current?.focus();
            return;
          }
          (
            menuRef.current?.querySelector('[role="menuitemradio"][aria-checked="true"]:not([disabled])') ??
            rows.find((item) => !item.disabled)
          )?.focus();
          return;
        }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          moveFocus(event.key === 'ArrowDown' ? 1 : -1);
        }
      };

      const onBlur = (event) => {
        if (
          event.relatedTarget instanceof Node &&
          (rootRef.current?.contains(event.relatedTarget) === true || menuRef.current?.contains(event.relatedTarget) === true)
        ) {
          return;
        }
        close();
      };

      const settleSelection = (result) => {
        if (result === undefined) return;
        if (result.ok) {
          if (rootRef.current !== null) closeAfterSelection();
          return;
        }
        const { error } = result;
        setActionError(
          error.code === 'session/writer-held'
            ? t('error.sessionInUse')
            : t('error.action', { message: `${error.code}: ${error.message}` }),
        );
      };

      const submit = (selection) => {
        lastActionRef.current = 'select';
        setSelectionFocus(true);
        setActionError(null);
        triggerRef.current?.focus();
        select(selection).then(settleSelection);
      };

      const choose = (selection) => {
        if (state.current !== null && state.current.provider === selection.provider && state.current.model === selection.model) {
          closeAfterSelection();
          return;
        }
        submit(selection);
      };

      const chooseEffort = (effort) => {
        if (state.current === null) return;
        if (effectiveEffort === effort) {
          closeAfterSelection();
          return;
        }
        submit({
          provider: state.current.provider,
          model: state.current.model,
          ...(effort === undefined ? {} : { reasoningEffort: effort }),
        });
      };

      const toggleFavorite = (key) => {
        setFavorites((current) => {
          const next = current.includes(key) ? current.filter((item) => item !== key) : [...current, key];
          writeFavorites(next);
          return next;
        });
      };

      // 已收藏模型的提示补上所属套餐名：收藏组里同名模型可能来自不同套餐。
      const planLabelOf = (providerId) => {
        const key = PLAN_LABEL_KEYS[providerId];
        return key === undefined ? undefined : t(key);
      };

      const modelTooltip = (provider, model, isFavorite = false) => {
        if (!isFavorite) return model.name;
        const plan = planLabelOf(provider.id);
        return plan === undefined ? model.name : `${model.name}（${plan}）`;
      };

      const waiting = currentChoice === undefined && state.status === 'loading';
      const modelLabel = waiting ? t('trigger.loading') : (currentChoice?.model.name ?? t('trigger.fallback'));
      const currentIsFavorite = currentChoice !== undefined
        && favoriteSet.has(modelKey(currentChoice.group.id, currentChoice.model.id));
      const triggerModelTooltip = currentChoice === undefined
        ? modelLabel
        : modelTooltip(currentChoice.group.provider, currentChoice.model, currentIsFavorite);
      const triggerLabel = effortLabel === undefined ? triggerModelTooltip : `${triggerModelTooltip} · ${effortLabel}`;
      const triggerAria = waiting
        ? t('trigger.loading')
        : currentChoice === undefined
          ? t('trigger.selectAria')
          : effortLabel === undefined
            ? t('trigger.aria', { model: triggerModelTooltip })
            : t('trigger.ariaEffort', { model: triggerModelTooltip, effort: effortLabel });

      // 本 entry 不声明 children（见 apply 内注释），因此拿不到宿主的 renderSlot，模型名与徽标自行渲染。
      // 排布沿用官方 label slot 的 fallback：trigger 里徽标在前，menu/option 里徽标在后。
      const renderModelLabel = (provider, model, placement) =>
        h(
          'span',
          { 'data-provider-id': provider.id, 'data-model-id': model.id },
          model.badge === undefined
            ? model.name
            : h(
                'span',
                { className: 'dmf-badgedName' },
                placement === 'trigger'
                  ? h(
                      React.Fragment,
                      null,
                      h('span', { className: 'dmf-badge' }, resolveText(model.badge.text)),
                      ' ',
                    )
                  : null,
                h('span', { className: 'dmf-badgedNameText' }, model.name),
                placement === 'trigger'
                  ? null
                  : h(
                      React.Fragment,
                      null,
                      ' ',
                      h('span', { className: 'dmf-badge' }, resolveText(model.badge.text)),
                    ),
              ),
        );

      let itemIndex = 0;
      let modelIndex = 0;
      const itemRef = () => {
        const at = itemIndex++;
        return (node) => {
          itemRefs.current[at] = node;
        };
      };

      const retryButton = (label, onRetry) =>
        h(
          'button',
          { type: 'button', className: 'dmf-retry', onClick: onRetry },
          label,
        );

      const loadErrorBox = (label) =>
        h(
          'div',
          { className: 'dmf-error', role: 'alert' },
          h('span', null, t('error.action', { message: state.error })),
          retryButton(label, reload),
        );

      const searchInput = showSearch
        ? h(
            'div',
            { className: 'dmf-searchRow' },
            h('input', {
              ref: searchRef,
              className: 'dmf-search',
              type: 'text',
              role: 'searchbox',
              'aria-label': t('search.placeholder'),
              'aria-controls': `${id}-models`,
              'aria-activedescendant': activeModelIndex < 0 ? undefined : `${id}-model-${activeModelIndex}`,
              placeholder: t('search.placeholder'),
              value: query,
              readOnly: busy,
              onChange: (event) => {
                changeQuery(event.target.value);
              },
            }),
            query !== ''
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'dmf-searchClear',
                    'aria-label': t('search.clear'),
                    disabled: busy,
                    onClick: () => {
                      changeQuery('');
                      searchRef.current?.focus();
                    },
                  },
                  h(Icon, { name: 'close', size: 14 }),
                )
              : null,
          )
        : null;

      const modelGroups =
        pane !== 'model' || filteredGroups.length === 0
          ? null
          : h(
              'div',
              {
                id: `${id}-models`,
                className: 'dmf-groups',
                role: 'menu',
                'aria-label': t('menu.model'),
              },
              filteredGroups.map((group) => {
                const children = [
                  h(
                    'div',
                    { key: 'group-label-' + group.id, className: 'dmf-groupLabel', role: 'presentation' },
                    group.provider.name,
                  ),
                ];
                for (const model of group.models) {
                  const index = modelIndex++;
                  const provider = model.dmfProvider ?? group.provider;
                  const providerId = provider.id;
                  const key = modelKey(providerId, model.id);
                  const selected = state.current?.provider === providerId && state.current.model === model.id;
                  const isFavorite = favoriteSet.has(key);
                  const favoriteLabel = t(isFavorite ? 'favorite.remove' : 'favorite.add', { model: model.name });
                  children.push(
                    h(
                      'div',
                      {
                        key,
                        className: 'dmf-row',
                        'data-highlighted': index === activeModelIndex ? '' : undefined,
                        onMouseMove: () => {
                          if (busy || index === activeModelIndex) return;
                          if (showSearch) setHighlightedIndex(index);
                          else itemRefs.current[index]?.focus();
                        },
                      },
                      h(
                        'button',
                        {
                          ref: itemRef(),
                          type: 'button',
                          role: 'menuitemradio',
                          'aria-checked': selected,
                          id: `${id}-model-${index}`,
                          tabIndex: showSearch ? -1 : 0,
                          onFocus: () => {
                            setHighlightedIndex(index);
                          },
                          className: cx(
                            'dmf-option',
                            selected && 'dmf-selected',
                            index === activeModelIndex && 'dmf-optionActive',
                          ),
                          title: modelTooltip(provider, model, isFavorite),
                          disabled: busy,
                          onClick: () => {
                            choose({ provider: providerId, model: model.id });
                          },
                        },
                        h(
                          'span',
                          { className: 'dmf-optionCopy' },
                          h(
                            'span',
                            { className: 'dmf-modelName' },
                            renderModelLabel(provider, model, 'option'),
                          ),
                        ),
                        h(
                          'span',
                          { className: 'dmf-check' },
                          pending !== null && pending.provider === providerId && pending.model === model.id
                            ? h(Spinner)
                            : selected
                              ? h(Icon, { name: 'check' })
                              : null,
                        ),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          role: 'menuitem',
                          className: 'dmf-star',
                          'aria-pressed': isFavorite,
                          'aria-label': favoriteLabel,
                          title: favoriteLabel,
                          disabled: busy,
                          onClick: (event) => {
                            event.stopPropagation();
                            toggleFavorite(key);
                          },
                        },
                        h(Icon, { name: isFavorite ? 'star-filled' : 'star', size: 15 }),
                      ),
                    ),
                  );
                }
                return h(React.Fragment, { key: group.id }, children);
              }),
            );

      const modelPaneChildren = [
        searchInput,
        state.status === 'loading'
          ? h('div', { className: 'dmf-status', role: 'status' }, t('status.loading'))
          : null,
        state.error !== null && lastActionRef.current === 'load' ? loadErrorBox(t('action.reload')) : null,
        ...(state.failures ?? []).map((failure) =>
          h(
            'div',
            { className: 'dmf-warning', role: 'status', key: 'failure-' + failure.id },
            h(
              'span',
              null,
              t('warning.groupLoad', {
                name: failure.id === 'deepseek-account' ? t('provider.account') : failure.name,
                message: failure.message,
              }),
            ),
            retryButton(t('action.reload'), reload),
          ),
        ),
        modelGroups,
        state.status === 'ready' && filteredGroups.length === 0
          ? h(
              'div',
              { className: 'dmf-empty', role: 'status' },
              t(choices.length === 0 ? 'empty.models' : 'search.empty'),
            )
          : null,
      ];

      const effortOptions =
        pane !== 'effort'
          ? null
          : effortChoices.length === 0
            ? h('div', { className: 'dmf-empty' }, t('empty.efforts'))
            : effortChoices.map((level) => {
              const selected = effectiveEffort === level.effort;
              const pendingThis =
                pending !== null &&
                pending.provider === state.current?.provider &&
                pending.model === state.current.model &&
                pending.reasoningEffort === level.effort;
              return h(
                'button',
                {
                  key: level.key,
                  ref: itemRef(),
                  type: 'button',
                  role: 'menuitemradio',
                  'aria-checked': selected,
                  className: cx('dmf-option', selected && 'dmf-selected'),
                  disabled: busy,
                  onClick: () => {
                    chooseEffort(level.effort);
                  },
                },
                h('span', { className: 'dmf-optionCopy' }, h('span', { className: 'dmf-modelName' }, level.label)),
                h(
                  'span',
                  { className: 'dmf-check' },
                  pendingThis ? h(Spinner) : selected ? h(Icon, { name: 'check' }) : null,
                ),
              );
            });

      const effortPaneChildren = [
        state.error !== null && lastActionRef.current === 'load' ? loadErrorBox(t('action.reload')) : null,
        h('div', { className: 'dmf-groups' }, effortOptions),
      ];

      const rootCellArgs = [];
      if (pane === 'root') {
        rootCellArgs.push(
        h(
          'button',
          {
            key: 'model-cell',
            ref: itemRef(),
            type: 'button',
            role: 'menuitem',
            className: 'dmf-cell',
            title: currentChoice === undefined
              ? modelLabel
              : modelTooltip(currentChoice.group.provider, currentChoice.model, currentIsFavorite),
            onClick: () => {
              drill('model');
            },
          },
          h('span', { className: 'dmf-cellLabel' }, t('menu.model')),
          h(
            'span',
            { className: 'dmf-cellValue' },
            currentChoice === undefined
              ? modelLabel
              : renderModelLabel(currentChoice.group.provider, currentChoice.model, 'menu'),
          ),
          h(Icon, { name: 'chevron-right', className: 'dmf-cellChevron', size: 12 }),
        ),
      );
      if (reasoning !== undefined) {
        rootCellArgs.push(
          h(
            'button',
            {
              key: 'effort-cell',
              ref: itemRef(),
              type: 'button',
              role: 'menuitem',
              className: 'dmf-cell',
              onClick: () => {
                drill('effort');
              },
            },
            h('span', { className: 'dmf-cellLabel' }, t('menu.effort')),
            h('span', { className: 'dmf-cellValue' }, effortLabel),
            h(Icon, { name: 'chevron-right', className: 'dmf-cellChevron', size: 12 }),
          ),
        );
      }
      // 官方入口会把 conversation.input.model.options 的贡献（其他插件追加的菜单项）渲染在根菜单末尾。
      // 本 entry 不声明 children，宿主不会给它 renderSlot，这些贡献在收藏菜单里无法渲染——这是不与官方
      // entry 争抢 children 声明权的代价（见 apply 内注释）。
      }

      const actionNotice =
        actionError === null
          ? null
          : h(
              'div',
              { className: 'dmf-error', role: 'alert' },
              h('span', null, actionError),
              retryButton(t('action.dismiss'), () => setActionError(null)),
            );

      const menu =
        open && typeof document !== 'undefined'
          ? ReactDOM.createPortal(
              h(
                'div',
                {
                  ref: menuRef,
                  id: `${id}-menu`,
                  className: 'dmf-menu',
                  style: anchorStyle,
                  role: pane === 'model' ? 'group' : 'menu',
                  'aria-label': t('menu.aria'),
                  'aria-busy': state.status === 'loading' || busy,
                },
                actionNotice,
                pane === 'root' ? rootCellArgs : pane === 'model' ? modelPaneChildren : effortPaneChildren,
              ),
              document.body,
            )
          : null;

      return h(
        'div',
        {
          ref: rootRef,
          className: 'dmf-root',
          onKeyDown: onRootKeyDown,
          onBlur,
          onMouseDown: (event) => {
            if (event.target instanceof Element && event.target.closest('button') !== null) event.preventDefault();
          },
        },
        h(
          'button',
          {
            ref: triggerRef,
            type: 'button',
            className: 'dmf-trigger',
            style: anchorStyle,
            'aria-label': triggerAria,
            'aria-haspopup': 'menu',
            'aria-expanded': open,
            'aria-controls': open ? `${id}-menu` : undefined,
            title: triggerLabel,
            'aria-busy': busy,
            'data-selection-focus': selectionFocus ? '' : undefined,
            onBlur: () => {
              setSelectionFocus(false);
            },
            disabled: locked,
            onClick: () => {
              if (open) close(true);
              else show();
            },
          },
          h(Icon, { name: 'data', className: 'dmf-triggerIcon', size: 16 }),
          h(
            'span',
            { className: 'dmf-triggerLabel' },
            currentChoice === undefined
              ? modelLabel
              : renderModelLabel(currentChoice.group.provider, currentChoice.model, 'trigger'),
          ),
          effortLabel !== undefined ? h('span', { className: 'dmf-triggerEffort' }, effortLabel) : null,
          busy
            ? h(Spinner)
            : h(Icon, {
                name: 'chevron-down',
                className: cx('dmf-chevron', open && 'dmf-chevronOpen'),
                size: 16,
              }),
        ),
        menu,
      );
    }

    function isMobileDevice() {
      try {
        return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
      } catch (error) {
        return false;
      }
    }

    return {
      name: 'dsh-model-favorites',
      inject: ['locale', 'sessions', 'slots'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-model-favorites: dictionaries');
        ctx.inject(['slots', 'modelDirectories'], (scope) => {
          const models = scope.modelDirectories;
          const sessions = scope.sessions;
          // 官方 dsh-client-ui-model-selection 以默认 priority 0 注册 conversation.input.model，
          // 并在同一次 register 里声明 children（conversation.input.model.label / .options）。
          // slot registry 规定一个 child key 全局只能被一个 entry 声明：第二份声明会让 register 抛
          // "slot ... is already declared (by an entry in ...)"，抛错的注册还会被 slots.inject 永久 retire。
          // 所以这里用更小的 priority 盖过官方 entry（single slot 取 priority 数值最小者），并且
          // 绝不声明 children、也不往两个子 slot 里注册任何东西——模型名与菜单项全部由 ModelSelect 自绘。
          // 代价：启用期间模型菜单里看不到第三方对 label/options 子 slot 的贡献（例如 agent-team 的
          // 团队模式开关行）；官方 entry 始终存活，禁用本插件后官方菜单立即恢复。
          scope.slots.inject('conversation.input.model', () =>
            scope.slots.register(
              {
                name: 'conversation.input.model',
                priority: -10,
                locale: NS,
                inject: (sessionId) => {
                  const directory = models.directoryFor(sessionId);
                  const available = sessions.subagentAddress(sessionId) === undefined;
                  return {
                    available,
                    directory: directory.store,
                    load: () => {
                      if (available) directory.load().catch(() => {});
                    },
                    resolveText: (text) => ctx.locale.resolveText(text),
                    select: (selection) => (available ? directory.select(selection) : Promise.resolve(undefined)),
                  };
                },
              },
              ModelSelect,
            ),
          );
        });
      },
    };
  },
});
