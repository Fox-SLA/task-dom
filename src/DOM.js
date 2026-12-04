export function appendToBody(tag, content, count) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const node = document.createElement(tag);
    node.textContent = content;
    fragment.append(node);
  }
  document.body.append(fragment);
}

export function generateTree(childrenCount, level) {
  function createNode(depth) {
    const node = document.createElement('div');
    node.className = `item_${depth}`;
    if (depth < level) {
      for (let i = 0; i < childrenCount; i += 1) {
        node.append(createNode(depth + 1));
      }
    }
    return node;
  }
  return createNode(1);
}

export function replaceNodes() {
  const tree = generateTree(2, 3);
  for (const node of tree.querySelectorAll('.item_2')) {
    const section = document.createElement('section');
    section.className = node.className;
    section.append(...node.childNodes);
    node.replaceWith(section);
  }
  return tree;
}
