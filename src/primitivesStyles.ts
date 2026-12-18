export const primitivesStyleId = 'yyp-primitives-styles';
// Dark defaults allow the components to render without a host theme.
// Hosts can override any --yyp-* token.
const MONO = `ui-monospace,'SF Mono',SFMono-Regular,Menlo,Consolas,monospace`;
const FONT = `var(--yyp-font-family,${MONO})`;
const RING = `var(--yyp-focus-ring,0 0 0 2px rgba(var(--yyp-accent-rgb,16,185,129),.5))`;
const FIELD_RING = `var(--yyp-focus-ring,0 0 0 2px rgba(var(--yyp-accent-rgb,16,185,129),.15))`;
export const primitivesCss = `
/* ==================== BADGE / CHIP ==================== */
.yyp-badge{display:inline-flex;align-items:center;padding:2px 6px;border-radius:var(--yyp-radius-xs,2px);font-family:${FONT};font-size:var(--yyp-badge-font-size,9px);font-weight:var(--yyp-badge-weight,700);letter-spacing:var(--yyp-badge-tracking,.05em);text-transform:var(--yyp-badge-case,uppercase);overflow-wrap:anywhere;border:1px solid;font-variant-numeric:tabular-nums}
.yyp-badge-primary{background:var(--yyp-badge-bg,rgba(var(--yyp-accent-rgb,16,185,129),.1));color:var(--yyp-badge-color,var(--yyp-accent,#10b981));border-color:var(--yyp-badge-border,rgba(var(--yyp-accent-rgb,16,185,129),.3))}
.yyp-badge-warning{background:var(--yyp-badge-bg,rgba(var(--yyp-warning-rgb,245,165,36),.1));color:var(--yyp-badge-color,var(--yyp-warning,#f5a524));border-color:var(--yyp-badge-border,rgba(var(--yyp-warning-rgb,245,165,36),.3))}
.yyp-badge-danger{background:var(--yyp-badge-bg,rgba(var(--yyp-danger-rgb,244,80,106),.1));color:var(--yyp-badge-color,var(--yyp-danger,#f4506a));border-color:var(--yyp-badge-border,rgba(var(--yyp-danger-rgb,244,80,106),.3))}
.yyp-badge-info{background:var(--yyp-badge-bg,rgba(var(--yyp-blue-rgb,59,130,246),.1));color:var(--yyp-badge-color,var(--yyp-blue,#3b82f6));border-color:var(--yyp-badge-border,rgba(var(--yyp-blue-rgb,59,130,246),.3))}
.yyp-badge-neutral{background:var(--yyp-badge-bg,var(--yyp-surface-2,#1e2228));color:var(--yyp-badge-color,var(--yyp-text-2,#a9b2bb));border-color:var(--yyp-badge-border,var(--yyp-border,#2c323a))}
.yyp-badge-rec{background:var(--yyp-badge-bg,rgba(var(--yyp-danger-rgb,244,80,106),.1));color:var(--yyp-badge-color,var(--yyp-danger,#f4506a));border-color:var(--yyp-badge-border,rgba(var(--yyp-danger-rgb,244,80,106),.4));animation:yyp-pulse 1.4s infinite}



/* ==================== BUTTON ==================== */
.yyp-btn{--yyp-btn-h:var(--yyp-control-h,32px);position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:var(--yyp-btn-h);padding:0 12px;box-sizing:border-box;border-radius:var(--yyp-radius-sm,5px);border:1px solid;cursor:pointer;text-decoration:none;font-family:${FONT};font-size:var(--yyp-button-font-size,10px);font-weight:var(--yyp-button-weight,700);text-transform:var(--yyp-button-case,uppercase);letter-spacing:var(--yyp-button-tracking,.06em);font-variant-numeric:tabular-nums;transition:background var(--yyp-transition-fast,.12s),border-color var(--yyp-transition-fast,.12s),transform var(--yyp-transition-fast,.12s);color:var(--yyp-text,#f0f2f4)}
.yyp-btn-sm{--yyp-btn-h:var(--yyp-control-h-sm,28px);padding:0 10px}
.yyp-btn-lg{--yyp-btn-h:var(--yyp-control-h-lg,36px);padding:0 16px}
.yyp-btn:focus-visible{outline:none;box-shadow:${RING}}
.yyp-btn:active{transform:var(--yyp-button-active-transform,scale(.95))}
.yyp-btn:disabled,.yyp-btn[aria-disabled="true"]{opacity:var(--yyp-disabled-opacity,.5);cursor:not-allowed}
.yyp-btn:disabled:active,.yyp-btn[aria-disabled="true"]:active{transform:none}
.yyp-btn-default{background:var(--yyp-surface-2,#1e2228);border-color:var(--yyp-border,#2c323a)}
.yyp-btn-default:hover:not(:disabled,[aria-disabled="true"]){background:var(--yyp-control-hover-bg,var(--yyp-surface-3,#262b31));border-color:var(--yyp-border-strong,#3a424c)}
.yyp-btn-active{background:rgba(var(--yyp-accent-rgb,16,185,129),.1);border-color:var(--yyp-accent,#10b981);color:var(--yyp-accent,#10b981)}
.yyp-btn-ghost{border:1px solid transparent;background:transparent}
.yyp-btn-ghost:hover:not(:disabled,[aria-disabled="true"]){background:var(--yyp-control-hover-bg,var(--yyp-surface-2,#1e2228))}
.yyp-btn.primary{color:var(--yyp-bg,#0b0d0f);background:var(--yyp-accent,#10b981);border-color:var(--yyp-accent,#10b981)}
.yyp-btn.primary:hover:not(:disabled,[aria-disabled="true"]){background:var(--yyp-accent-hover,#34d399);border-color:var(--yyp-accent-hover,#34d399)}
.yyp-btn.danger{color:var(--yyp-bg,#0b0d0f);background:var(--yyp-danger,#f4506a);border-color:var(--yyp-danger,#f4506a)}
.yyp-btn.danger:hover:not(:disabled,[aria-disabled="true"]){filter:brightness(1.1)}
.yyp-btn-ghost.danger{color:var(--yyp-danger,#f4506a);background:transparent;border-color:transparent}
.yyp-btn-ghost.danger:hover:not(:disabled,[aria-disabled="true"]){background:rgba(var(--yyp-danger-rgb,244,80,106),.1)}
.yyp-btn-icon{width:var(--yyp-btn-h);min-width:var(--yyp-btn-h);flex:none;padding:0}
.yyp-btn.icon{width:var(--yyp-control-h-sm,28px);height:var(--yyp-control-h-sm,28px);min-width:var(--yyp-control-h-sm,28px);padding:0}

.yyp-btn-wrap{height:auto;min-height:var(--yyp-btn-h);max-width:100%;padding-block:8px;white-space:normal;overflow-wrap:anywhere;text-align:center}
.yyp-btn-wrap > *{min-width:0}
.yyp-btn-wrap > svg{flex:none}
.yyp-btn-wide{width:100%}

.yyp-btn-row{width:100%;min-width:0;min-height:var(--yyp-row-min-h,36px);height:auto;justify-content:flex-start;text-align:start;padding:6px 10px;background:transparent;border-color:transparent;text-transform:none;letter-spacing:normal;white-space:normal;overflow-wrap:anywhere}
.yyp-btn-row:hover:not(:disabled,[aria-disabled="true"]){background:var(--yyp-row-hover-bg,var(--yyp-surface-3,#262b31))}
.yyp-btn-row[aria-pressed="true"],.yyp-btn-row[aria-current]:not([aria-current="false"]){background:var(--yyp-row-active-bg,rgba(var(--yyp-accent-rgb,16,185,129),.1));border-color:var(--yyp-row-active-border,var(--yyp-accent,#10b981))}
.yyp-btn-row:active{transform:none}
.yyp-filter-chip{max-width:100%;min-width:0;border-radius:999px;text-transform:none;letter-spacing:normal}
.yyp-filter-chip-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.yyp-btn-loading{color:transparent!important}
.yyp-btn-loading .yyp-btn-spin{position:absolute;top:50%;left:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border:2px solid rgba(var(--yyp-text-rgb,240,242,244),.3);border-top-color:currentColor;border-radius:50%;color:var(--yyp-text,#f0f2f4);animation:yyp-rot .8s linear infinite}

/* ==================== INPUT / SELECT ==================== */
.yyp-input{height:var(--yyp-control-h,32px);box-sizing:border-box;background:var(--yyp-input-bg,#0e1013);border:1px solid var(--yyp-border-strong,#3a424c);border-radius:var(--yyp-radius-sm,5px);padding:0 10px;color:var(--yyp-text,#f0f2f4);font-family:${FONT};font-size:var(--yyp-control-font-size,12px);font-variant-numeric:tabular-nums;outline:none;transition:border-color var(--yyp-transition-fast,.12s),box-shadow var(--yyp-transition-fast,.12s)}
textarea.yyp-input{height:auto;padding:8px 10px;line-height:1.5}
.yyp-input:focus{border-color:var(--yyp-accent,#10b981);box-shadow:${FIELD_RING}}
.yyp-input:disabled{opacity:var(--yyp-disabled-opacity,.5);cursor:not-allowed}
.yyp-input::placeholder{color:var(--yyp-text-3,#6a727b)}
.yyp-input-error{border-color:var(--yyp-danger,#f4506a)}
.yyp-input-error:focus{border-color:var(--yyp-danger,#f4506a);box-shadow:0 0 0 2px rgba(var(--yyp-danger-rgb,244,80,106),.15)}

.yyp-select{min-width:0;max-width:100%;height:var(--yyp-control-h,32px);box-sizing:border-box;background:var(--yyp-input-bg,#0e1013);border:1px solid var(--yyp-border-strong,#3a424c);border-radius:var(--yyp-radius-sm,5px);padding:0 32px 0 10px;color:var(--yyp-text,#f0f2f4);font-family:${FONT};font-size:var(--yyp-control-font-size,12px);outline:none;cursor:pointer;appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23a9b2bb' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");background-repeat:no-repeat;background-position:right 10px center;background-size:14px;transition:border-color var(--yyp-transition-fast,.12s),box-shadow var(--yyp-transition-fast,.12s)}
.yyp-select:focus{border-color:var(--yyp-accent,#10b981);box-shadow:${FIELD_RING}}
.yyp-select:disabled{opacity:var(--yyp-disabled-opacity,.5);cursor:not-allowed}

/* ==================== FILE INPUT ==================== */
.yyp-file{display:block;position:relative;width:100%;min-width:0;max-width:100%;box-sizing:border-box}
.yyp-file-native{position:absolute;inset:0;width:100%;height:100%;margin:0;z-index:1;opacity:0;cursor:pointer}
.yyp-file-native::file-selector-button{width:100%;height:100%;cursor:inherit}
.yyp-file-surface{display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-height:var(--yyp-control-h,32px);padding:6px 10px;box-sizing:border-box;border-radius:var(--yyp-radius-sm,5px);border:1px solid var(--yyp-border-strong,#3a424c);background:var(--yyp-input-bg,#0e1013);color:var(--yyp-text,#f0f2f4);font-family:${FONT};font-size:var(--yyp-control-font-size,12px);pointer-events:none}
.yyp-file-native:hover:not(:disabled)+.yyp-file-surface{background:var(--yyp-control-hover-bg,var(--yyp-surface-2,#1e2228))}
.yyp-file-native:focus-visible+.yyp-file-surface{border-color:var(--yyp-accent,#10b981);box-shadow:${RING}}
.yyp-file-native:disabled{cursor:not-allowed}
.yyp-file-native:disabled+.yyp-file-surface{opacity:var(--yyp-disabled-opacity,.5)}
.yyp-file-native[aria-invalid="true"]+.yyp-file-surface{border-color:var(--yyp-danger,#f4506a)}
.yyp-file-icon{display:inline-flex;flex:none}
.yyp-file-name{flex:1 1 8ch;min-width:0;overflow-wrap:anywhere}
.yyp-file-action{max-width:100%;color:var(--yyp-accent,#10b981);font-weight:600;overflow-wrap:anywhere}

/* ==================== CHECKBOX / RADIO ==================== */
.yyp-check{--yyp-check-dimension:var(--yyp-check-size,14px);width:var(--yyp-check-dimension);height:var(--yyp-check-dimension);min-width:var(--yyp-check-dimension);min-height:var(--yyp-check-dimension);margin:0;cursor:pointer;accent-color:var(--yyp-accent,#10b981)}
.yyp-check:focus-visible{outline:none;box-shadow:${RING};border-radius:var(--yyp-radius-xs,2px)}
.yyp-check:disabled{opacity:var(--yyp-disabled-opacity,.5);cursor:not-allowed}

/* ==================== TOGGLE (SWITCH) ==================== */
.yyp-toggle{position:relative;display:inline-flex;align-items:center;width:var(--yyp-toggle-width,38px);height:var(--yyp-toggle-height,22px);flex:0 0 auto;border:none;padding:0;border-radius:999px;background:var(--yyp-input-bg,#0e1013);box-shadow:inset 0 0 0 1px var(--yyp-border-strong,#3a424c);cursor:pointer;transition:background var(--yyp-transition-normal,.2s)}
.yyp-toggle-knob{position:absolute;top:2px;inset-inline-start:2px;width:calc(var(--yyp-toggle-height,22px) - 6px);height:calc(var(--yyp-toggle-height,22px) - 6px);border-radius:50%;background:var(--yyp-text-2,#a9b2bb);transition:transform var(--yyp-transition-normal,.2s),background var(--yyp-transition-normal,.2s)}
.yyp-toggle[aria-checked="true"]{background:var(--yyp-accent,#10b981);box-shadow:inset 0 0 0 1px var(--yyp-accent,#10b981)}
.yyp-toggle[aria-checked="true"] .yyp-toggle-knob{transform:translateX(calc(var(--yyp-toggle-width,38px) - var(--yyp-toggle-height,22px)));background:var(--yyp-bg,#0b0d0f)}
.yyp-toggle[aria-checked="true"]:dir(rtl) .yyp-toggle-knob{transform:translateX(calc(var(--yyp-toggle-height,22px) - var(--yyp-toggle-width,38px)))}
.yyp-toggle:focus-visible{outline:none;box-shadow:${RING}}
.yyp-toggle:disabled{opacity:var(--yyp-disabled-opacity,.5);cursor:not-allowed}

/* ==================== SLIDER ==================== */
.yyp-slider{position:relative;height:var(--yyp-slider-hit-height,6px);width:100%;border-radius:999px;cursor:pointer;overflow:hidden;outline:none;user-select:none;touch-action:pan-y}
.yyp-slider::before{content:"";position:absolute;inset-inline:0;top:50%;height:var(--yyp-slider-track-height,6px);transform:translateY(-50%);border-radius:999px;background:var(--yyp-input-bg,#0e1013)}
.yyp-slider-disabled{opacity:var(--yyp-disabled-opacity,.5);cursor:not-allowed}
.yyp-slider-disabled .yyp-slider-handle{display:none}
.yyp-slider:focus-visible{box-shadow:${RING}}
.yyp-slider-fill{position:absolute;height:var(--yyp-slider-track-height,6px);left:0;top:50%;transform:translateY(-50%);border-radius:999px;background:var(--yyp-accent,#10b981);transition:background-color var(--yyp-transition-fast,.15s)}
.yyp-slider-handle{position:absolute;top:50%;transform:translate(-50%,-50%);height:10px;width:10px;border-radius:50%;background:var(--yyp-text,#f0f2f4);border:1px solid var(--yyp-accent,#10b981);box-shadow:0 0 3px rgba(0,0,0,.5);opacity:0;transition:opacity var(--yyp-transition-fast,.15s)}
.yyp-slider:hover .yyp-slider-handle,.yyp-slider:focus-visible .yyp-slider-handle{opacity:1}

/* ==================== SPINNER ==================== */
.yyp-spinner{display:inline-flex;align-items:center;justify-content:center;pointer-events:none}
.yyp-spinner-svg{animation:yyp-rot 1s linear infinite;height:40px;width:40px;color:var(--yyp-accent,#10b981)}

/* ==================== FIELD ==================== */
.yyp-field{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;min-width:0}
.yyp-field-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.yyp-number-field{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:2px;min-width:0}
.yyp-number-field input{width:100%;min-width:0;padding-inline:4px;text-align:center}
.yyp-number-field button{padding-inline:6px;min-width:var(--yyp-number-step-width,28px)}
.yyp-field-label{color:var(--yyp-text,#f0f2f4)}
.yyp-field-description{color:var(--yyp-text-2,#a9b2bb)}
.yyp-field-error{color:var(--yyp-danger,#f4506a)}

/* ==================== NOTICE ==================== */
.yyp-notice{--yyp-notice-accent:var(--yyp-blue,#3b82f6);display:flex;align-items:flex-start;gap:8px;min-width:0;padding:8px 10px;border:1px solid var(--yyp-border,#2c323a);border-inline-start:3px solid var(--yyp-notice-accent);border-radius:var(--yyp-radius-sm,5px);background:var(--yyp-surface-2,#1e2228);color:var(--yyp-text,#f0f2f4);font-family:${FONT};font-size:var(--yyp-control-font-size,12px);line-height:1.4}
.yyp-notice-success{--yyp-notice-accent:var(--yyp-accent,#10b981)}
.yyp-notice-warning{--yyp-notice-accent:var(--yyp-warning,#f5a524)}
.yyp-notice-error{--yyp-notice-accent:var(--yyp-danger,#f4506a)}
.yyp-notice-icon{display:inline-flex;flex:none;color:var(--yyp-notice-accent)}
.yyp-notice-content{min-width:0;overflow-wrap:anywhere}

/* ==================== DIALOG ==================== */
.yyp-dialog{box-sizing:border-box;width:min(var(--yyp-dialog-width,35rem),calc(100% - 2rem));max-height:calc(100% - 2rem);padding:0;overflow:auto;border:1px solid var(--yyp-border-strong,#3a424c);border-radius:var(--yyp-radius-sm,5px);background:var(--yyp-surface-2,#1e2228);color:var(--yyp-text,#f0f2f4)}
.yyp-dialog::backdrop{background:rgba(0,0,0,.65)}
.yyp-dialog-content{padding:var(--yyp-dialog-padding,1rem)}
.yyp-dialog-media{width:min(var(--yyp-dialog-width,1440px),calc(100% - 1rem));max-height:calc(100dvh - 1rem)}
.yyp-dialog-media .yyp-dialog-header{position:sticky;top:0;z-index:1;margin-block-start:calc(-1 * var(--yyp-dialog-padding,1rem));padding-block:var(--yyp-dialog-padding,1rem) .5rem;background:var(--yyp-surface-2,#1e2228)}
.yyp-dialog-media .yyp-dialog-header h2{overflow-wrap:anywhere;min-width:0}
.yyp-dialog-media .yyp-dialog-close{flex-shrink:0}
.yyp-dialog-media :is(img,video){display:block;max-width:100%;height:auto}
.yyp-dialog-header{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:.75rem}
.yyp-dialog-header h2{margin:0;font-size:1.125rem}
.yyp-dialog-title-action{display:inline-flex;flex:none}
.yyp-dialog-title-action+.yyp-dialog-close{margin-inline-start:auto}
.yyp-dialog-close{min-width:var(--yyp-control-h,32px);padding:0;font-size:1.25rem}
.yyp-dialog-description{margin:0 0 .75rem;color:var(--yyp-text-2,#a9b2bb)}

/* ==================== HELP TOOLTIP ==================== */
.yyp-help{display:inline-flex;vertical-align:middle}
.yyp-tooltip-anchor{display:contents}
.yyp-help-trigger{width:24px;height:24px;min-width:24px;padding:0;border:1px solid var(--yyp-border,#2c323a);border-radius:50%;font-size:12px}
.yyp-help-tooltip{position:fixed;visibility:hidden;inset:auto;z-index:1000;box-sizing:border-box;width:max-content;max-width:min(18rem,var(--yyp-floating-width,calc(100vw - 16px)));margin:0;padding:6px 9px;overflow:auto;overscroll-behavior:contain;white-space:normal;overflow-wrap:anywhere;border:1px solid var(--yyp-border-strong,#3a424c);border-radius:var(--yyp-radius-sm,5px);background:var(--yyp-surface-2,#1e2228);color:var(--yyp-text,#f0f2f4);font-size:.8125rem;line-height:1.4}
.yyp-help-tooltip[data-positioned]{visibility:visible}
.yyp-help-tooltip[hidden]{display:none}

/* ==================== CHOICES ==================== */
.yyp-choice-row{box-sizing:border-box;display:flex;flex-wrap:wrap;gap:2px;max-width:100%;width:fit-content;padding:2px;border:1px solid var(--yyp-border,#2c323a);border-radius:var(--yyp-radius-md,6px);background:var(--yyp-input-bg,#0e1013)}
.yyp-choice{min-height:var(--yyp-control-h,32px);height:auto;max-width:100%;min-width:0;padding:4px 10px;white-space:normal;overflow-wrap:anywhere}
.yyp-choice[data-selected="true"],.yyp-choice[data-selected="true"]:hover:not(:disabled,[aria-disabled="true"]){background:var(--yyp-accent,#10b981);color:var(--yyp-bg,#0b0d0f)}
.yyp-tabpanel{padding-block-start:8px}
.yyp-tabpanel:focus-visible,.yyp-popover:focus-visible{outline:none;box-shadow:${RING}}

/* ==================== POPOVER AND COMBOBOX ==================== */
.yyp-popover-anchor{display:contents}
.yyp-floating{position:fixed;visibility:hidden;inset:auto;z-index:1000;box-sizing:border-box;margin:0;width:max-content;max-width:min(24rem,var(--yyp-floating-width,calc(100vw - 16px)));overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;border:1px solid var(--yyp-border-strong,#3a424c);border-radius:var(--yyp-radius-sm,5px);background:var(--yyp-surface-2,#1e2228);color:var(--yyp-text,#f0f2f4);font-size:.8125rem}
.yyp-floating[data-positioned]{visibility:visible}
.yyp-floating[hidden]{display:none}
.yyp-popover{padding:8px}
.yyp-context-menu{min-width:min(10rem,var(--yyp-floating-width,100vw));padding:4px}
.yyp-context-item{display:flex;width:100%;min-width:0;min-height:var(--yyp-row-min-h,36px);height:auto;justify-content:flex-start;text-align:start;white-space:normal;overflow-wrap:anywhere;letter-spacing:normal;text-transform:none;padding:6px 10px}
.yyp-context-item[aria-disabled="true"]:hover{background:transparent}
.yyp-context-item span{min-width:0}
.yyp-context-icon{display:inline-flex;flex:none}
.yyp-combobox{display:grid;gap:6px;min-width:0}
.yyp-combobox > input{width:100%;min-width:0}
.yyp-combobox-popup{padding:2px;max-width:var(--yyp-floating-width,calc(100vw - 16px))}
.yyp-combobox-option,.yyp-combobox-empty{padding:6px 8px}
.yyp-combobox-option{border-radius:var(--yyp-radius-xs,2px);cursor:pointer}
.yyp-combobox-option:hover:not([aria-disabled="true"]){background:var(--yyp-surface-3,#262b31)}
.yyp-combobox-option[aria-selected="true"]{background:var(--yyp-surface-3,#262b31);box-shadow:inset 0 0 0 1px var(--yyp-accent,#10b981)}
.yyp-combobox-option[aria-disabled="true"],.yyp-combobox-empty{color:var(--yyp-text-2,#a9b2bb)}
.yyp-combobox-option[aria-disabled="true"]{cursor:not-allowed}

@keyframes yyp-rot{to{transform:rotate(360deg)}}
@keyframes yyp-pulse{0%,100%{opacity:1}50%{opacity:.3}}

/* ==================== CARD / DISCLOSURE ==================== */
.yyp-card,.yyp-btn.yyp-btn-card,.yyp-card-radio-surface{box-sizing:border-box;min-width:0;max-width:100%;padding:var(--yyp-card-padding,12px);border:1px solid var(--yyp-border,#2c323a);border-radius:var(--yyp-radius-sm,5px);background:var(--yyp-surface-2,#1e2228);color:var(--yyp-text,#f0f2f4);overflow-wrap:anywhere}
.yyp-btn.yyp-btn-card{height:auto;min-height:var(--yyp-btn-h);justify-content:flex-start;text-align:start;white-space:normal}
.yyp-btn-card:hover:not(:disabled,[aria-disabled="true"]),.yyp-card-radio:hover .yyp-card-radio-input:not(:disabled)+.yyp-card-radio-surface{background:var(--yyp-control-hover-bg,var(--yyp-surface-3,#262b31))}
.yyp-btn.yyp-btn-card[aria-pressed="true"]{border-color:var(--yyp-accent,#10b981)}
.yyp-card-radio{position:relative;display:block;min-width:0;cursor:pointer}
.yyp-card-radio-input{position:absolute;inline-size:1px;block-size:1px;clip-path:inset(50%);margin:0}
.yyp-card-radio-surface{display:flex;align-items:flex-start;gap:8px;height:100%}
.yyp-card-radio-surface::after{content:"";margin-inline-start:auto;flex:none;inline-size:.75em;block-size:.75em;border:1px solid currentColor;border-radius:50%}
.yyp-card-radio-input:checked+.yyp-card-radio-surface{border-color:var(--yyp-accent,#10b981)}
.yyp-card-radio-input:checked+.yyp-card-radio-surface::after{background:currentColor}
.yyp-card-radio-input:focus-visible+.yyp-card-radio-surface{box-shadow:${RING}}
.yyp-card-radio-input:disabled+.yyp-card-radio-surface{opacity:var(--yyp-disabled-opacity,.5);cursor:not-allowed}
.yyp-card-radio-surface small,.yyp-disclosure-summary small{display:block;color:var(--yyp-text-2,#a9b2bb)}
.yyp-disclosure{overflow-wrap:anywhere}
.yyp-disclosure-border{border:1px solid var(--yyp-border,#2c323a);border-radius:var(--yyp-radius-sm,5px)}
.yyp-disclosure-divider{border-block-end:1px solid var(--yyp-border,#2c323a)}
.yyp-disclosure-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;cursor:pointer;list-style:none}
.yyp-disclosure-summary::-webkit-details-marker{display:none}
.yyp-disclosure-summary:focus-visible{outline:2px solid var(--yyp-accent,#10b981);outline-offset:-2px}
.yyp-disclosure-chevron{flex:none;width:.55em;height:.55em;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);margin-inline-end:4px}
.yyp-disclosure[open]>.yyp-disclosure-summary .yyp-disclosure-chevron{transform:rotate(225deg)}
.yyp-disclosure-body{padding:0 12px 12px}
.yyp-copy-status:not(:empty){display:block;overflow-wrap:anywhere}

@media (forced-colors:active){
  .yyp-select{appearance:auto;-webkit-appearance:auto;background-image:none;padding-inline-end:10px}
  :is(.yyp-btn,.yyp-input,.yyp-select,.yyp-toggle,.yyp-slider,.yyp-disclosure-summary):focus-visible,
  .yyp-card-radio-input:focus-visible+.yyp-card-radio-surface{outline:2px solid Highlight;outline-offset:-2px}
  .yyp-card-radio-input:checked+.yyp-card-radio-surface{border-color:Highlight}
  .yyp-card-radio-input:checked+.yyp-card-radio-surface::after,.yyp-slider-fill{background:Highlight;forced-color-adjust:none}
}

@media (prefers-reduced-motion:reduce){
  .yyp-badge-rec{animation:none}
  .yyp-spinner-svg,.yyp-btn-loading .yyp-btn-spin{animation-duration:1.5s}
  .yyp-btn:active{transform:none}
  .yyp-btn,.yyp-input,.yyp-select,.yyp-toggle,.yyp-toggle-knob,.yyp-slider-fill{transition:none}
}
`;
