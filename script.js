const OWNER_EMAIL = 'sujalbhoir1217@gmail.com';

const form = document.getElementById('reflectionForm');
const status = document.getElementById('formStatus');
const song = document.getElementById('reflectionSong');

// Browsers may block autoplay until the visitor interacts with the page.
if (song) {
  song.play().catch(() => {
    const startSong = () => song.play().catch(() => {});
    document.addEventListener('pointerdown', startSong, { once: true });
    document.addEventListener('keydown', startSong, { once: true });
  });
}

if (form && status) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const answers = [
      ['Name', 'name'],
      ['One good thing about 2026', 'highlight'],
      ['What I gained, lost, or learned', 'lesson'],
      ['Anything I didn’t get to say this year', 'honesty'],
      ['What I hope for in 2027', 'hope']
    ];
    const completedAnswers = answers
      .map(([label, key]) => [label, String(data.get(key) || '').trim()])
      .filter(([, answer]) => answer);

    if (!completedAnswers.some(([label]) => label !== 'Name')) {
      status.textContent = 'Please answer at least one question before sharing.';
      return;
    }

    const name = String(data.get('name') || '').trim();
    const heading = name ? `2026 Reflection from ${name}` : '2026 Reflection';
    const body = [heading, '', ...completedAnswers.map(([label, answer]) => `${label}:\n${answer}`)].join('\n\n');
    const encodedBody = encodeURIComponent(body);
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const whatsappUrl = isMobile
      ? `https://wa.me/919022711339?text=${encodedBody}`
      : `https://web.whatsapp.com/send?phone=919022711339&text=${encodedBody}`;

    status.textContent = 'Opening WhatsApp with your reflection ready to send…';
    if (isMobile) {
      // The wa.me universal link opens WhatsApp when installed, or its browser page otherwise.
      window.location.href = whatsappUrl;
    } else {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  });
}
