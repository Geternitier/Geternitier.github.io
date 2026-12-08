const hasClass = (node, name) => node.properties?.className?.includes(name);
const isTable = (node) => node.tagName === 'table';

export default function rehypeNoteTables() {
  return (tree) => {
    const ids = new Set();
    function collectIds(node) {
      if (node.properties?.id) ids.add(node.properties.id);
      node.children?.forEach(collectIds);
    }
    collectIds(tree);

    let nextId = 1;
    function labelTable(table, caption) {
      if (table.properties.ariaLabel || table.properties.ariaLabelledBy) return;
      if (!caption.properties.id) {
        let id;
        do {
          id = 'note-table-caption-' + nextId++;
        } while (ids.has(id));
        caption.properties.id = id;
        ids.add(id);
      }
      table.properties.ariaLabelledBy = [caption.properties.id];
    }

    function formatTables(parent) {
      if (!parent.children) return;
      const children = [];
      let precedingCaption = -1;
      for (const node of parent.children) {
        if (node.type === 'comment' || (node.type === 'text' && !node.value.trim())) {
          children.push(node);
          continue;
        }

        const wrapped = hasClass(node, 'table-scroll');
        let table;
        if (isTable(node)) table = node;
        else if (wrapped) table = node.children.find(isTable);
        if (table) {
          const captions = [];
          if (precedingCaption >= 0) {
            captions.push(...children.splice(precedingCaption, 1));
          }

          const nativeCaption = table.children.findIndex((child) => child.tagName === 'caption');
          if (nativeCaption >= 0) {
            const [caption] = table.children.splice(nativeCaption, 1);
            // Keep the caption outside the scroll area and use it as the table's accessible name.
            caption.tagName = 'div';
            if (!hasClass(caption, 'table-caption')) {
              caption.properties.className = [...(caption.properties.className ?? []), 'table-caption'];
            }
            captions.push(caption);
          }
          if (captions.length) labelTable(table, captions.at(-1));

          formatTables(table);
          children.push(wrapped ? node : {
            type: 'element',
            tagName: 'div',
            properties: { className: ['table-scroll'] },
            children: [table],
          }, ...captions);
        } else {
          formatTables(node);
          children.push(node);
        }

        precedingCaption = hasClass(node, 'table-caption') ? children.length - 1 : -1;
      }
      parent.children = children;
    }
    formatTables(tree);
  };
}
