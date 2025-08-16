import { ReactNode } from 'react';

const createLegend = (
  name: string,
  color: string,
  shape: 'square' | 'circle' | 'bullet' | 'dot' | 'dash' | string,
  fontSize = '12px'
) => {
  let shapeHtml: string | ReactNode = '';
  const shapeStyle = `display:inline-block;width:6px;height:6px;background-color:${color}`;
  switch (shape) {
    case 'square':
      shapeHtml = `<span style="${shapeStyle}"></span>`;
      break;
    case 'bullet':
      shapeHtml = `<span style="border-radius:50%;${shapeStyle}border:solid 2px ${color};background-color:transparent;"></span>`;
      break;
    case 'circle':
      shapeHtml = `<span style="border-radius:50%;${shapeStyle}"></span>`;
      break;
    case 'dash':
      shapeHtml = `<span style="height:2px;width:8px;background-color:${color};"></span>`;
      break;
    case 'dot':
      shapeHtml = `<span style="color:${color};font-size: 16px;line-height:0;">...</span>`;
      break;
    default:
      shapeHtml = shape;
      break;
  }
  return `<span style="display:inline-flex;gap:0.25rem;direction:rtl;align-items: center;font-size:${fontSize};width:max-content" class="custom-legend">
        ${shapeHtml}
        <span style="color:${color};" class="name">${name}</span>
        </span>`;
};
export default createLegend;
