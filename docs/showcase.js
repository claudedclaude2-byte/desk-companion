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
    ['Find my latest PDF in Downloads.', 'Appliance warranty.pdf',
      'This is the most recently modified PDF in Downloads. Check the name and date before opening it.',
      'Downloads · Modified yesterday at 16:20', 'What was searched?',
      'Only Downloads. The local search uses file names and modification dates. Choose a result to read the document itself.',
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
  const language = demo.querySelector('select');
  const tabs = demo.querySelector('.options');
  const buttons = Array.from(tabs.querySelectorAll('button'));
  const samples = {
    en: {
      label: 'Choose an example',
      tabs: buttons.map(button => button.textContent),
      rows: examples
    },
    'sr-Latn': {
      label: 'Izaberi primer',
      tabs: ['Kuća', 'Fajlovi', 'Posao', 'Tim'],
      rows: [
        ["Podseti me u ponedeljak u 10:30 da vratim knjige u biblioteku.","Vrati knjige u biblioteku","Ponedeljak u 10:30 · Jednom, na ovom računaru","Lokalno vreme · Aplikacija mora da radi da bi se oglasio podsetnik.","Proveri podsetnik","Proveri dan i vreme. Kad vratiš knjige, označi zadatak kao završen u dnevnom planu.","Primer · Podsetnik nije zakazan"],
        ["Pronađi najnoviji PDF u Downloads.","Garancija za frižider.pdf","Ovaj PDF je poslednji izmenjen u fascikli Downloads. Proveri naziv i datum pre otvaranja.","Downloads · Izmenjeno juče u 16:20","Gde je izvršena pretraga?","Samo u fascikli Downloads. Pretraga upoređuje nazive i datume izmena. Izaberi dokument da pročitaš sadržaj.","Primer · Nijedna datoteka nije otvorena"],
        ["Možemo li da pomerimo isporuku za četvrtak?","Prvo traži pismenu potvrdu.","„Obe strane moraju pismeno da potvrde promenu datuma isporuke.“","Ugovor sa dobavljačem.pdf · Strana 4","Pogledaj nacrt odgovora","Možete li pismeno da potvrdite da vam odgovara isporuka u četvrtak? Do tada ostaje prvobitni datum.","Primer · Poruka nije poslata"],
        ["Da li je drugi računar primio datoteku?","Još čekamo potvrdu.","Datoteka je u deljenoj fascikli. Drugi računar još nije potvrdio preuzimanje.","Deljena fascikla · Plan recepcije.pdf","Šta dalje?","Proveri potvrdu kada drugi računar preuzme datoteku. Ako ti treba i odobrenje plana, zatraži ga posebno.","Primer · Nijedna datoteka nije podeljena"]
      ]
    },
    'sr-Cyrl': {
      label: 'Изабери пример',
      tabs: ['Кућа', 'Фајлови', 'Посао', 'Тим'],
      rows: [
        ["Подсети ме у понедељак у 10:30 да вратим књиге у библиотеку.","Врати књиге у библиотеку","Понедељак у 10:30 · Једном, на овом рачунару","Локално време · Апликација мора да ради да би се огласио подсетник.","Провери подсетник","Провери дан и време. Кад вратиш књиге, означи задатак као завршен у дневном плану.","Пример · Подсетник није заказан"],
        ["Пронађи најновији ПДФ у Downloads.","Гаранција за фрижидер.pdf","Овај ПДФ је последњи измењен у фасцикли Downloads. Провери назив и датум пре отварања.","Downloads · Измењено јуче у 16:20","Где је извршена претрага?","Само у фасцикли Downloads. Претрага упоређује називе и датуме измена. Изабери документ да прочиташ садржај.","Пример · Ниједна датотека није отворена"],
        ["Можемо ли да померимо испоруку за четвртак?","Прво тражи писмену потврду.","„Обе стране морају писмено да потврде промену датума испоруке.“","Уговор са добављачем.pdf · Страна 4","Погледај нацрт одговора","Можете ли писмено да потврдите да вам одговара испорука у четвртак? До тада остаје првобитни датум.","Пример · Порука није послата"],
        ["Да ли је други рачунар примио датотеку?","Још чекамо потврду.","Датотека је у дељеној фасцикли. Други рачунар још није потврдио преузимање.","Дељена фасцикла · План рецепције.pdf","Шта даље?","Провери потврду када други рачунар преузме датотеку. Ако ти треба и одобрење плана, затражи га посебно.","Пример · Ниједна датотека није подељена"]
      ]
    }
  };

  let active = 0;
  function renderExample() {
    const locale = language.value;
    const sample = samples[locale];
    tabs.lang = locale;
    tabs.setAttribute('aria-label', sample.label);
    buttons.forEach((button, index) => { button.textContent = sample.tabs[index]; });
    demo.querySelector('[aria-live]').lang = locale;
    demo.querySelector('.draft').lang = locale;
    fields.forEach((field, index) => { field.textContent = sample.rows[active][index]; });
  }
  choices(tabs, index => {
    active = index;
    demo.querySelector('.draft').open = false;
    renderExample();
  });
  language.addEventListener('change', renderExample);
  language.hidden = false;
  renderExample();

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
