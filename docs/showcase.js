(() => {
  'use strict';

  // Use the static first example as the default, including without JavaScript.
  function choices(group, select) {
    const buttons = Array.from(group.querySelectorAll('button'));
    buttons.forEach((button, index) => button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      select(index);
    }));
    group.hidden = false;
  }

  const demo = document.querySelector('#demo');
  const fields = ['.bubble', '.answer strong', '.answer p', '.answer small',
    '.draft summary', '.draft p', '.draft small'].map(s => demo.querySelector(s));
  const examples = [
    fields.map(el => el.textContent),
    ['Find my latest PDF.', 'Appliance warranty.pdf',
      'This is the most recently modified PDF in the example folders. Check the name and date before opening it.',
      'Documents · Modified yesterday at 16:20', 'What was searched?',
      'The local search uses file names and dates. Choose a result to read the document itself.',
      'Example results · No files opened'],
    ['Can we move the delivery to Thursday?', 'Get written confirmation first.',
      '“Changes to the delivery date require written confirmation from both parties.”',
      'Supplier agreement.pdf · Page 4', 'Preview the reply',
      'Could you confirm in writing that Thursday works for the delivery? We’ll keep the current date until we hear from you.',
      'Example draft · Nothing sent'],
    ['Has the other desk received my file?', 'Still waiting for a receipt.',
      'The file reached the shared folder. The receiving desk hasn’t confirmed pickup yet.',
      'Office share · Reception plan.pdf', 'What happens next?',
      'When the other desk picks up the file, check the receipt. A receipt confirms pickup. Ask separately if you need someone to approve the plan.',
      'Example handoff · No files shared']
  ];
  choices(demo.querySelector('.options'), index => {
    demo.querySelector('.draft').open = false;
    fields.forEach((field, pos) => { field.textContent = examples[index][pos]; });
  });

  const studio = document.querySelector('#studio figure');
  const image = studio.querySelector('img');
  const caption = studio.querySelector('figcaption');
  const views = [
    [image.getAttribute('src'), image.alt, caption.textContent],
    ['room-preview.png', 'Plan Studio preview of a furnished room in 3D.', '3D preview · Approximate furniture heights'],
    ['draft-estimate.png', 'Draft estimate showing items and prices for the office.', 'Draft estimate · Check any missing prices before sharing']
  ];
  choices(studio.querySelector('.options'), index => {
    const [path, alt, label] = views[index];
    studio.querySelector('a').href = path;
    image.alt = alt;
    image.src = path;
    caption.textContent = label;
  });

  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
  const hero = demo.closest('.hero');
  const orbit = demo.querySelector('.orbit');
  hero.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    orbit.style.setProperty('--eye-x', (2 * (event.clientX - rect.left) / rect.width - 1) * 9 + 'px');
    orbit.style.setProperty('--eye-y', (2 * (event.clientY - rect.top) / rect.height - 1) * 7 + 'px');
  });
  hero.addEventListener('pointerleave', () => {
    orbit.style.removeProperty('--eye-x');
    orbit.style.removeProperty('--eye-y');
  });
})();
