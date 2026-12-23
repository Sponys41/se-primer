const cy_ = (ad) => cy.get(`[data-cy="${ad}"]`), dur = () => cy.wait(Cypress.env('YAVAS') ? 1500 : 0);
const basla = (seviye) => { cy.visit('/'); cy_('basla').should('be.disabled'); cy_(`seviye-${seviye}`).check(); cy_('rol-testci').check(); cy_('hedef-veri').check(); dur(); cy_('basla').click(); };
const oyna = (yol) => [...yol].forEach((k) => { dur(); cy_(`karar-${k}`).click(); cy_('ne').should('not.be.empty'); cy_('neden').should('not.be.empty'); dur(); cy_('devam').click(); });
describe('Gece Nöbeti', () => {
  for (const a of 'ab') for (const b of 'ab') for (const c of 'ab') it(`yol ${a}${b}${c}`, () => { basla('yeni'); oyna(a + b + c); cy_('son').should('have.attr', 'data-son', a + b + c === 'aba' ? 'iyi' : 'kotu'); });
  it('yeni başlayan ipucu görür, deneyimli süreyle oynar', () => { basla('yeni'); cy_('ipucu').should('be.visible'); cy_('sure').should('not.exist'); cy.clock(); basla('deneyimli'); cy_('sure').should('contain', 'saniye'); cy_('ipucu').should('not.exist'); cy.tick(61000); cy_('sure').should('not.exist'); cy_('ipucu').should('be.visible'); });
  it('tutor cevabı söylemez, soru sorar', () => { basla('yeni'); cy_('tutor-girdi').type('Cevap A mı?'); cy_('tutor-gonder').click(); cy.get('#sohbet .o').should('contain', '?').and('not.contain', 'Evet'); });
});
