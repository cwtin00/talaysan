const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

if (menu && navigation) {
  document.documentElement.classList.add('has-menu');
  const mobile = window.matchMedia('(max-width: 56rem)');
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  mobile.addEventListener('change', () => setMenu(false));
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (navigation.classList.contains('open') && !event.target.closest('.nav')) setMenu(false);
  });
}

// WhatsApp numarasını ülke koduyla birlikte girin.
const CONTACT = { gmail: '', whatsapp: '' };
const form = document.querySelector('#contact-form');

if (form) {
  const product = new URLSearchParams(window.location.search).get('urun');
  if (['0', '1', '2'].includes(product)) {
    form.elements.Konu.selectedIndex = Number(product) + 1;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const channel = event.submitter?.value === 'whatsapp' ? 'whatsapp' : 'gmail';
    const result = document.querySelector('#result');
    const viaGmail = channel === 'gmail';
    const recipient = viaGmail ? CONTACT.gmail.trim() : CONTACT.whatsapp.replace(/\D/g, '');
    if (!recipient) {
      result.textContent = viaGmail
        ? 'Talaysan’ın e-posta adresi henüz tanımlanmadığı için mesaj oluşturulamadı.'
        : 'Talaysan’ın WhatsApp numarası henüz tanımlanmadığı için mesaj oluşturulamadı.';
      return;
    }

    const fields = Array.from(new FormData(form))
      .map(([name, value]) => [name, value.trim()])
      .filter(([, value]) => value);
    const message = ['Merhaba Talaysan,', '', ...fields.map(([name, value]) => `${name}: ${value}`)].join('\n');
    const url = viaGmail
      ? new URL('https://mail.google.com/mail/')
      : new URL(`https://wa.me/${recipient}`);
    const params = viaGmail
      ? { view: 'cm', fs: '1', to: recipient, su: `Talaysan - ${form.elements.Konu.value}`, body: message }
      : { text: message };
    url.search = new URLSearchParams(params);
    window.open(url.href, '_blank', 'noopener,noreferrer');
    result.textContent = 'Mesajınız hazır. Gönderimi açılan uygulamada onaylayın.';
  });
}

const dialog = document.querySelector('#gallery-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  const photos = Array.from(document.querySelectorAll('.gallery-open'));
  const preview = dialog.querySelector('img');
  const counter = dialog.querySelector('.gallery-count');
  let activeIndex = 0;

  function showPhoto(index) {
    activeIndex = (index + photos.length) % photos.length;
    const photo = photos[activeIndex].querySelector('img');
    preview.src = photo.currentSrc || photo.src;
    preview.alt = photo.alt;
    counter.textContent = `${activeIndex + 1} / ${photos.length}`;
  }

  photos.forEach((button, index) => {
    button.addEventListener('click', () => {
      showPhoto(index);
      dialog.showModal();
    });
  });
  dialog.querySelector('.gallery-prev').addEventListener('click', () => showPhoto(activeIndex - 1));
  dialog.querySelector('.gallery-next').addEventListener('click', () => showPhoto(activeIndex + 1));
  dialog.querySelector('.gallery-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => preview.removeAttribute('src'));
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog &&
      (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom)) {
      dialog.close();
    }
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showPhoto(activeIndex - 1);
    if (event.key === 'ArrowRight') showPhoto(activeIndex + 1);
  });
}
