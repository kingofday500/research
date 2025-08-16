import { TooltipItem } from 'helpers/models';
import { Theme } from 'modules/Shared/Models';
import { conditionalColor } from './color';
import isNan from './isNan';
import { formatNumber, thousondSeparator } from './string';

export const chartTooltipWrapper = (
  children: string,
  theme?: Theme,
  className?: string,
  style?: string
): string => {
  let html = `<div class="custom-tooltip ${className ?? ''}" 
        style="display:flex;
        flex-direction:column;
        padding: 5px 10px;
        background: var(--bg);
        color:var(--text);
        border-radius: 10px;
        z-index:9999;
        opacity: 1;
        box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.2);${style ? style : ''}">${children}</div>`;
  return html;
};
export const createTooltip = (
  items: TooltipItem[],
  theme: Theme,
  date?: string,
  className?: string,
  dateFontSize?: string,
  dateOpacity?: string,
  fontSize = '13px'
): string => {
  let html = '';
  for (let x of items) {
    if (typeof x === 'string') {
      html += x;
      continue;
    }
    if (x.value === null || x.value === '') continue;
    let v: string | number | undefined = '';
    if (isNan(x.value)) {
      v = x.value;
    } else if (x.formatValue) {
      v = formatNumber(parseFloat(x.value?.toString() ?? '0'));
    } else {
      v = `${x.prefix ? `<span>${x.prefix}</span> ` : ''}${thousondSeparator(parseFloat((x.value ?? 0).toString()))}${x.suffix ? ` <span>${x.suffix}</span>` : ''}`;
    }
    html += `<div class='${className ?? ''}'
      style='display:flex;justify-content:space-between;gap:0.625rem;font-size: ${fontSize};${x.divider ? 'border-top:solid 1px #ccc;margin-top:4px;padding-top:4px;' : ''}${x.colorForValue ? '' : x.color ? `color:${x.color};` : ''}'>
      <span style="direction:${x.dir ?? 'ltr'};display:inline-flex;margin-right:3px;${x.colorForValue ? `color:${x.color};` : x.redGreenMode ? `color:${conditionalColor(x.value as number, theme)};` : ''}">${v}</span>
      ${x.name ? `<span style="display:inline-block;direction:${x.dir ?? 'rtl'};">${x.name}</span>` : ''}</div>`;
  }
  if (date)
    html += `<b style="font-size: ${dateFontSize ?? '11px'};opacity:${dateOpacity ?? '.5'};">${date}</b>`;
  return chartTooltipWrapper(html, theme);
};
