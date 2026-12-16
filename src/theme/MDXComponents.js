// The default MDX component map plus the tags our remark plugins emit, so the
// generated elements (and a hand-written one) need no import on the page.
import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import YouTubeEmbed from '@site/src/components/YouTubeEmbed';
import ScrollTable from '@site/src/components/ScrollTable';

// A Markdown task-list item (`- [ ] text`) renders as a bare disabled checkbox before its text; wrapped in
// a <label>, the checkbox takes the item's text as its name (axe label).
function TaskListItem({ className, children, ...props }) {
  const Li = MDXComponents.li || 'li';
  if (typeof className === 'string' && className.split(' ').includes('task-list-item')) {
    return (
      <Li className={className} {...props}>
        <label>{children}</label>
      </Li>
    );
  }
  return (
    <Li className={className} {...props}>
      {children}
    </Li>
  );
}

export default {
  ...MDXComponents,
  YouTubeEmbed,
  table: ScrollTable,
  li: TaskListItem,
};
