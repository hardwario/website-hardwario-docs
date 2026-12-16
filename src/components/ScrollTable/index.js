// Every Markdown table, wrapped in a scroll container that a keyboard can reach: a table wider than
// the column (wide on a phone) scrolls inside the wrapper, which is a focusable, labelled region
// (axe scrollable-region-focusable). The label is the table's header row, else "Table".
import React from 'react';
import { translate } from '@docusaurus/Translate';

function textOf(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (React.isValidElement(node)) return textOf(node.props.children);
  return '';
}

function headerRow(children) {
  let row = null;
  const find = (node) => {
    if (row || node == null) return;
    if (Array.isArray(node)) return node.forEach(find);
    if (!React.isValidElement(node)) return;
    if (node.type === 'tr') {
      row = node;
      return;
    }
    find(node.props.children);
  };
  find(children);
  if (!row) return '';
  return React.Children.toArray(row.props.children)
    .map((cell) => textOf(cell).trim())
    .filter(Boolean)
    .join(', ');
}

export default function ScrollTable(props) {
  const label =
    headerRow(props.children).replace(/\s+/g, ' ').slice(0, 120) ||
    translate({ id: 'theme.docs.table.scrollRegion', message: 'Table', description: 'The accessible name of a table scroll region' });
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={label}>
      <table {...props} />
    </div>
  );
}
