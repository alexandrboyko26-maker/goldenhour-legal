// EN / UK switch: remembers the choice, opens in Ukrainian for Ukrainian browsers or ?lang=uk.
function setLang(l) {
  document.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el.dataset.lang !== l; });
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('active', b.dataset.set === l));
  document.documentElement.lang = l;
  try { localStorage.setItem('gh-lang', l); } catch (e) {}
}
(function () {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null; try { saved = localStorage.getItem('gh-lang'); } catch (e) {}
  const nav = (navigator.language || 'en').toLowerCase().startsWith('uk') ? 'uk' : 'en';
  setLang(q === 'uk' || q === 'en' ? q : (saved || nav));
})();
