/* Rodapé completo. Namespace: FN.footer */
window.FN = window.FN || {};

FN.footer = (function () {
  const u = FN.u, html = u.html;

  function mount(el) {
    const leagues = FN.db.featuredLeagues();
    const intl = FN.db.listedCompetitions().filter(c => !c.featured || c.category !== 'national-league').filter(c => ['world-cup', 'champions-league', 'libertadores', 'mundial-clubes', 'copa-america', 'euro'].indexOf(c.id) >= 0);
    el.innerHTML = html`
      <div class="container">
        <div class="footer-grid">
          <div class="footer-about">${FN.art.logo()}<p>Portal independente de futebol com campeonatos, clubes, seleções, classificações, rankings de títulos e a história da Copa do Mundo — construído apenas com HTML, CSS e JavaScript.</p></div>
          <div><h4>Navegação</h4><ul>${FN.header.NAV.map(n => html`<li><a href="${n.href}">${n.label}</a></li>`)}</ul></div>
          <div><h4>Principais campeonatos</h4><ul>${leagues.map(c => html`<li><a href="#/campeonato/${c.id}">${c.name}</a></li>`)}</ul></div>
          <div><h4>Internacionais</h4><ul>${intl.map(c => html`<li><a href="${c.id === 'world-cup' ? '#/copa-do-mundo' : '#/campeonato/' + c.id}">${c.name}</a></li>`)}</ul></div>
          <div><h4>Sobre o projeto</h4><ul><li><a href="#/fontes">Fontes e critérios dos dados</a></li><li><a href="#/artilharia">Artilharia e jogadores</a></li><li><a href="#/quiz">Quiz de futebol</a></li><li><a href="#/favoritos">Meu Futebol</a></li></ul></div>
        </div>
        <div class="footer-bottom">
          <p><strong>Atualização dos dados:</strong> base estática compilada em ${u.fmtDate(FN.data.TODAY_BUILD)}. As informações <strong>não</strong> são atualizadas em tempo real; cada conjunto de dados indica se é verificado, histórico estático ou demonstrativo (veja <a href="#/fontes">Fontes e critérios</a>).</p>
          <p><strong>Aviso:</strong> o FutNotícias é um projeto independente, sem vínculo com federações, ligas ou clubes. Marcas, nomes, escudos e logotipos pertencem aos seus respectivos proprietários; os escudos exibidos aqui são monogramas estilizados, não os emblemas oficiais.</p>
          <p>© ${new Date().getFullYear()} FutNotícias — projeto independente e sem fins comerciais.</p>
        </div>
      </div>`.s;
  }
  return { mount };
})();
