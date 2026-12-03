function render(parent: HTMLElement, child: HTMLElement, input: HTMLInputElement): void {
  parent.appendChild(child);
  child.setAttribute('data-id', '1');
  child.parentNode?.removeChild(child);
  parent.innerText = 'done';
  parent.replaceChild(child, input);
  input.onchange = (): void => {
    document.cookie = 'seen=1';
  };
  globalThis.document.getElementById('app')?.classList.add('ready');
}

function onKey(element: HTMLElement, isOpen: boolean): void {
  element.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      globalThis.postMessage(event.which);
    }
  });
  if (isOpen) {
    element.classList.add('open');
  } else {
    element.classList.remove('open');
  }
}

export { onKey, render };
