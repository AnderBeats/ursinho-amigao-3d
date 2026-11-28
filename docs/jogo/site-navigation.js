(() => {
  const source = document.currentScript;
  const card = document.querySelector('.intro-card');
  if (!card || document.getElementById('backToSite') || window.ursinhoNative === true ||
      location.hostname === 'appassets.androidplatform.net') return;

  const navigation = document.createElement('nav');
  navigation.className = 'intro-site-navigation';
  const link = document.createElement('a');
  link.id = 'backToSite';
  link.href = source.dataset.siteHome;
  const arrow = document.createElement('span');
  arrow.textContent = '←';
  arrow.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  link.append(arrow, label);
  navigation.append(link);
  card.prepend(navigation);

  const labels = {
    pt: ['Voltar ao site', 'Navegação do site'],
    en: ['Back to website', 'Website navigation'],
    es: ['Volver al sitio', 'Navegación del sitio']
  };
  const update = () => {
    const language = document.getElementById('languagePicker')?.value;
    const text = labels[language] || labels.pt;
    label.textContent = text[0];
    navigation.setAttribute('aria-label', text[1]);
  };
  document.getElementById('languagePicker')?.addEventListener('change', update);
  window.addEventListener('load', update, {once: true});
  update();
})();
