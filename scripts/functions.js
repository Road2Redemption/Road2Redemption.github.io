function toggleblock(blockId) {
  const block = document.getElementById(blockId);
  if (!block) return;
  block.style.display = block.style.display === 'none' ? '' : 'none';
}
