function classList(node) {
  const names = [];
  const value = node.properties?.className ?? node.properties?.class;
  if (Array.isArray(value)) names.push(...value.flatMap((item) => String(item).split(/\s+/)));
  else if (typeof value === 'string') names.push(...value.split(/\s+/));
  for (const attribute of node.attributes ?? []) {
    if (attribute.name !== 'class' && attribute.name !== 'className') continue;
    const raw = typeof attribute.value === 'string' ? attribute.value : attribute.value?.value;
    if (typeof raw === 'string') names.push(...raw.split(/\s+/));
  }
  return names.filter(Boolean);
}

function readAttr(node, name) {
  const propertyName = name === 'aria-labelledby' ? 'ariaLabelledBy' : name === 'aria-label' ? 'ariaLabel' : name;
  const property = node.properties?.[propertyName];
  if (Array.isArray(property)) return property.map(String).join(' ');
  if (property != null && property !== false) return String(property);
  const attribute = node.attributes?.find((item) => item.name === name);
  if (!attribute) return '';
  return typeof attribute.value === 'string' ? attribute.value : attribute.value?.value ?? '';
}

function writeAttr(node, name, value) {
  if (node.properties) {
    if (name === 'aria-labelledby') node.properties.ariaLabelledBy = [value];
    else node.properties[name] = value;
    return;
  }
  node.attributes ??= [];
  const attribute = node.attributes.find((item) => item.name === name);
  if (attribute) attribute.value = value;
  else node.attributes.push({ type: 'mdxJsxAttribute', name, value });
}

const hasClass = (node, name) => classList(node).includes(name);
const isTable = (node) => node.tagName === 'table';

export default function rehypeNoteTables() {
  return (tree) => {
    const ids = new Set();
    function collectIds(node) {
      const id = readAttr(node, 'id');
      if (id) ids.add(id);
      node.children?.forEach(collectIds);
    }
    collectIds(tree);

    let nextId = 1;
    function labelTable(table, caption) {
      if (readAttr(table, 'aria-label') || readAttr(table, 'aria-labelledby')) return;
      let id = readAttr(caption, 'id');
      if (!id) {
        do {
          id = 'note-table-caption-' + nextId++;
        } while (ids.has(id));
        writeAttr(caption, 'id', id);
        ids.add(id);
      }
      writeAttr(table, 'aria-labelledby', id);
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
