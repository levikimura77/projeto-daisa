const priceFormat = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

document.querySelectorAll('[data-link]').forEach((link) => {
  link.href = daisa.links[link.dataset.link];
});
document.querySelector('[data-phone]').textContent = daisa.phone;

const categoryNav = document.querySelector('.categories');
const menuGroups = document.querySelector('.menu-groups');
const mainNav = document.querySelector('.site-header nav');

for (const category of daisa.categories) {
  if (!category.items.length) continue;

  const jumpLink = document.createElement('a');
  jumpLink.href = '#' + category.id;
  jumpLink.textContent = category.name;
  categoryNav.append(jumpLink);

  const section = document.createElement('section');
  section.id = category.id;
  section.className = 'menu-group';
  section.tabIndex = -1;
  section.setAttribute('aria-labelledby', category.id + '-title');

  const title = document.createElement('h3');
  title.id = category.id + '-title';
  title.textContent = category.name;

  const items = document.createElement('ul');
  items.className = 'menu-grid';

  for (const item of category.items) {
    const entry = document.createElement('li');
    const card = document.createElement(item.outOfStock ? 'article' : 'a');
    card.className = 'menu-card';
    if (item.outOfStock) {
      card.classList.add('is-out-of-stock');
      const stockLabel = document.createElement('p');
      stockLabel.className = 'stock-label';
      stockLabel.textContent = 'Fora de estoque';
      card.append(stockLabel);
    } else {
      const itemUrl = new URL(daisa.links.ifood);
      if (item.ifoodId) itemUrl.searchParams.set('prato', item.ifoodId);
      card.href = itemUrl.href;
      card.setAttribute('aria-label', 'Ver no iFood: ' + item.name + '. ' +
        (item.from ? 'A partir de ' : '') + priceFormat.format(item.price));
    }

    const content = document.createElement('div');
    content.className = 'menu-card-content';

    if (item.photo) {
      const image = document.createElement('img');
      image.src = item.photo.src;
      image.alt = item.photo.alt;
      image.width = item.photo.width;
      image.height = item.photo.height;
      image.loading = 'lazy';
      const thumbnail = document.createElement('div');
      thumbnail.className = 'menu-thumbnail';
      thumbnail.append(image);
      content.append(thumbnail);
    }

    const details = document.createElement('div');
    details.className = 'menu-card-detail';
    const name = document.createElement('h4');
    name.textContent = item.name;
    details.append(name);

    if (item.description || item.portion) {
      const description = document.createElement('p');
      description.className = 'item-description';
      description.textContent = [item.description, item.portion].filter(Boolean).join(' · ');
      details.append(description);
    }

    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = (item.from ? 'A partir de ' : '') + priceFormat.format(item.price);
    if (item.regularPrice) {
      const regularPrice = document.createElement('del');
      regularPrice.textContent = priceFormat.format(item.regularPrice);
      price.append(' ', regularPrice);
    }
    details.append(price);
    content.append(details);
    card.append(content);
    entry.append(card);
    items.append(entry);
  }

  section.append(title, items);
  menuGroups.append(section);
}

function updateCurrentLocation() {
  const hash = location.hash;
  const menuCategory = document.getElementById(hash.slice(1))?.classList.contains('menu-group');
  const sectionHash = menuCategory ? '#cardapio' : hash || '#inicio';

  for (const nav of [mainNav, categoryNav]) {
    for (const link of nav.querySelectorAll('a')) {
      if (link.hash === (nav === mainNav ? sectionHash : hash)) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }
}

updateCurrentLocation();
window.addEventListener('hashchange', updateCurrentLocation);

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const brandStrip = document.querySelector('.brand-strip');
  const entranceObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.target === brandStrip) {
        brandStrip.classList.toggle('has-entered', entry.isIntersecting && entry.intersectionRatio >= 0.2);
        continue;
      }
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('has-entered');
    }
  }, { threshold: 0.2 });

  const entrances = [
    '.brand-strip', '.about-copy', '.menu h2', '.menu-group h3', '.menu-card-content',
    '.price-note', '.contact h2', '.contact .actions', '.phone', '.footer-copy',
  ].join(', ');
  for (const element of document.querySelectorAll(entrances)) {
    entranceObserver.observe(element);
  }
}
