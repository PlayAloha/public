import { test, expect } from '@playwright/test';
const base = 'http://127.0.0.1:4173';
test('montador de jogos, FAQ, QR e documentos funcionam sem erros de página', async ({ page }) => {
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base);
  await page.getByRole('button',{name:'Menos uma pessoa'}).click();
  await page.getByRole('button',{name:'Menos uma pessoa'}).click();
  await expect(page.locator('#people-count')).toHaveText('2');
  await expect(page.getByRole('button',{name:'Menos uma pessoa'})).toBeDisabled();
  await expect(page.locator('.game-card[data-game="impostor"]')).toBeHidden();
  await expect(page.locator('.game-card[data-game="na-testa"]')).toBeVisible();
  await page.getByRole('button',{name:'Cada um no seu',exact:true}).click();
  await expect(page.locator('.game-card[data-game="na-testa"]')).toBeHidden();
  await expect(page.locator('.game-card[data-game="quem-sou-eu"]')).toBeVisible();
  await expect(page.locator('.picker-result b')).toHaveText('3');
  await page.getByRole('button',{name:'Mais uma pessoa'}).click();await page.getByRole('button',{name:'Mais uma pessoa'}).click();
  await page.getByRole('button',{name:'Um só, passando',exact:true}).click();
  await expect(page.locator('.game-card[data-game="resposta-falsa"]')).toBeHidden();
  await expect(page.locator('.game-card[data-game="impostor"]')).toBeVisible();
  await expect(page.locator('.game-card[data-game="na-testa"]')).toHaveAttribute('href','/jogos/na-testa/');
  await page.getByText('Todo mundo precisa baixar o app?',{exact:true}).click();
  await expect(page.locator('details').first()).toHaveAttribute('open','');
  await page.locator('.qr-toggle').click();
  await expect(page.locator('#qr-panel')).toBeVisible();
  await expect(page.locator('#qr-panel img')).toHaveJSProperty('complete',true);
  for(const route of ['privacidade','termos','exclusao-de-dados','suporte','en','es','en/privacy','es/privacidad','en/support','es/soporte','jogos/impostor','blog','llms.txt']) {
    const response=await page.request.get(`${base}/${route}${route.includes('.')?'':'/'}`);expect(response.status()).toBe(200);
  }
  expect((await page.request.get(`${base}/nao-existe`)).status()).toBe(404);
  expect((await page.request.get(`${base}/worker/index.mjs`)).status()).toBe(404);
  expect((await page.request.get(`${base}/content/jogos/01-impostor.md`)).status()).toBe(404);
  expect(errors).toEqual([]);
});
test('envia métricas só depois de permitir e para ao revogar',async({page})=>{
  const events=[];
  await page.route('**/api/events',route=>{events.push(route.request().postDataJSON());return route.fulfill({status:204});});
  await page.goto(`${base}/?utm_source=instagram&utm_medium=social&utm_campaign=party&email=private@example.com`);
  await page.locator('.qr-toggle').click();expect(events).toHaveLength(0);
  await page.locator('#privacy-settings').click();await page.locator('#analytics-accept').click();
  await expect.poll(()=>events.some(e=>e.event==='page_view'&&e.target==='home')).toBe(true);
  await page.locator('.qr-toggle').click();await page.locator('.qr-toggle').click();
  await expect.poll(()=>events.some(e=>e.event==='qr_open')).toBe(true);
  expect(events[0].source).toBe('instagram');expect(events[0].campaign).toBe('party');expect(JSON.stringify(events)).not.toContain('private@example.com');
  await page.locator('#privacy-settings').click();await page.locator('#analytics-decline').click();
  const afterRevocation=events.length;
  await page.locator('.qr-toggle').click();await page.locator('.qr-toggle').click();expect(events.length).toBe(afterRevocation);
  await page.reload();expect(await page.evaluate(()=>localStorage.getItem('aloha-metrics'))).toBe('denied');
});
test('baixar leva direto à loja do aparelho e a barra aparece depois do topo',async({browser})=>{
  const phones={ios:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1',android:'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'};
  for(const [store,userAgent] of Object.entries(phones)) {
    const context=await browser.newContext({viewport:{width:390,height:844},userAgent});const page=await context.newPage();
    await page.addInitScript(()=>localStorage.setItem('aloha-metrics','denied'));await page.goto(base);
    const own=page.locator(`#hero-download [data-store="${store}"]`);const other=page.locator(`#hero-download [data-store="${store==='ios'?'android':'ios'}"]`);
    await expect(own).toBeVisible();await expect(other).toBeHidden();
    await expect(own).toHaveAttribute('href',store==='ios'?/apps\.apple\.com/:/play\.google\.com.*referrer=/);
    await expect(page.locator('.dock-cta')).toHaveAttribute('data-store',store);
    await expect(page.locator('#dock')).toHaveClass(/is-tucked/);
    await page.locator('#jogos').scrollIntoViewIfNeeded();
    await expect(page.locator('#dock')).not.toHaveClass(/is-tucked/);
    await page.locator('#party').evaluate(section=>section.scrollIntoView({behavior:'instant'}));
    await expect(page.locator('[data-dock="party"]')).toHaveAttribute('aria-current','true');
    await context.close();
  }
  const desktop=await browser.newContext({viewport:{width:1440,height:900}});const page=await desktop.newPage();await page.goto(base);
  await expect(page.locator('#hero-download [data-store="ios"]')).toBeVisible();await expect(page.locator('#hero-download [data-store="android"]')).toBeVisible();
  await expect(page.locator('.dock-cta')).toHaveAttribute('href','#baixar');await desktop.close();
});
test('GPC prevalece sobre consentimento salvo',async({page})=>{
  const events=[];await page.route('**/api/events',route=>{events.push(1);return route.fulfill({status:204});});
  await page.addInitScript(()=>{localStorage.setItem('aloha-metrics','granted');Object.defineProperty(navigator,'globalPrivacyControl',{value:true});});
  await page.goto(base);await page.locator('.qr-toggle').click();
  await page.locator('#privacy-settings').click();await expect(page.locator('#analytics-accept')).toBeHidden();
  expect(events).toHaveLength(0);
});
test('conteúdo e lojas continuam disponíveis sem JavaScript',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();await page.goto(base);
  await expect(page.getByRole('heading',{level:1})).toBeVisible();await expect(page.locator('[data-store="ios"]').first()).toHaveAttribute('href',/apps.apple.com/);
  await page.locator('summary').first().click();await expect(page.locator('details').first()).toHaveAttribute('open','');await context.close();
});
for(const viewport of [{width:390,height:844},{width:1440,height:1000},{width:320,height:740},{width:768,height:1024}]) {
  test(`layout sem rolagem horizontal em ${viewport.width}x${viewport.height}`,async({page})=>{
    await page.setViewportSize(viewport);await page.goto(base);await page.evaluate(()=>document.fonts.ready);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    for(const id of ['jogos','party','diario','baixar']) { await page.locator('#'+id).scrollIntoViewIfNeeded(); }
    if ([390,1440].includes(viewport.width)) {
      await page.evaluate(()=>{localStorage.setItem('aloha-metrics','denied');});
      await page.reload();
      for(const id of ['jogos','party','diario','baixar']) await page.locator('#'+id).scrollIntoViewIfNeeded();
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.screenshot({path:`docs/qa/${viewport.width}x${viewport.height}.png`,fullPage:true,animations:'disabled'});
    }
    const missing=await page.locator('img').evaluateAll(images=>images.filter(img=>img.complete&&!img.naturalWidth).map(img=>img.src));expect(missing).toEqual([]);
  });
}
test('varal da Party troca o minigame, toca só quando aparece e respeita movimento reduzido',async({browser})=>{
  const context=await browser.newContext();const page=await context.newPage();await page.goto(base);
  const video=page.locator('#party .phone video');
  expect(await video.evaluate(v=>v.paused)).toBe(true);
  await page.locator('#party .phone').evaluate(phones=>phones.scrollIntoView({behavior:'instant',block:'center'}));
  await expect.poll(()=>video.evaluate(v=>!v.paused)).toBe(true);
  await page.getByRole('button',{name:'Passos do Hula'}).click();
  await expect(page.getByRole('button',{name:'Passos do Hula'})).toHaveAttribute('aria-pressed','true');
  await expect(page.locator('.mg-title')).toHaveText('Passos do Hula');
  await expect(video).toHaveAttribute('src','/assets/landing/mg/hula.mp4');await context.close();
  const calm=await browser.newContext({reducedMotion:'reduce'});const still=await calm.newPage();await still.goto(base);
  await still.locator('#party .phone').evaluate(phones=>phones.scrollIntoView({behavior:'instant',block:'center'}));await still.waitForTimeout(800);
  expect(await still.locator('#party .phone video').evaluate(v=>v.paused)).toBe(true);await expect(still.locator('.parrot')).toBeHidden();await calm.close();
});
test('anúncio sem UTM vira origem paga e a campanha segue para o Google Play',async({page})=>{
  const events=[];await page.route('**/api/events',route=>{events.push(route.request().postDataJSON());return route.fulfill({status:204});});
  await page.addInitScript(()=>localStorage.setItem('aloha-metrics','granted'));
  await page.goto(`${base}/?fbclid=AbC123secret`);
  await expect.poll(()=>events.find(e=>e.event==='page_view')).toBeTruthy();
  const view=events.find(e=>e.event==='page_view');expect(view.source).toBe('facebook');expect(view.medium).toBe('paid_social');expect(JSON.stringify(events)).not.toContain('AbC123secret');
  await page.goto(`${base}/?utm_source=TikTok&utm_medium=paid_social&utm_campaign=Party Dezembro&utm_content=video-tikis-30s`);
  await expect.poll(()=>events.filter(e=>e.event==='page_view').length).toBe(2);
  const ad=events.filter(e=>e.event==='page_view')[1];expect([ad.source,ad.campaign,ad.content]).toEqual(['tiktok','party-dezembro','video-tikis-30s']);
  const play=new URL(await page.locator('[data-store="android"]').first().getAttribute('href'));
  expect(new URLSearchParams(play.searchParams.get('referrer')).get('utm_campaign')).toBe('party-dezembro');
});
