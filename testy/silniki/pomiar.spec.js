// Pomiar tymczasowy: o co przeglądarka pyta serwer przy ponownym otwarciu, zależnie od tego, jak strona wcześniej pobierała pliki.
import { test as t } from '@playwright/test';
import { serwer } from './serwer.js';
const W = {
  nic: '',
  noStore: "await fetch('wersja.json', { cache: 'no-store' })",
  forceHtml: "await (await fetch('./', { cache: 'force-cache' })).text()",
  forceJs: "await (await fetch('lista.js', { cache: 'force-cache' })).text()",
  defaultHtml: "await (await fetch('./')).text()",
  sesja: "sessionStorage.setItem('a','1')",
};
for (const [nazwa, kod] of Object.entries(W)) for (const pauza of [0, 1500]) t(`pomiar ${nazwa} ${pauza}`, async ({ browser }) => {
  const log = [];
  const z = await serwer(new Proxy({}, { get: (_, s) => { const p = s.replace('/dziennik-nawykow/podglad/', '') || './'; log.push(p); return { './': ['text/html', '<!doctype html><input><script type="module" src="lista.js"></script>'], 'lista.js': ['text/javascript', `${kod}; window.gotowe = 1;`], 'wersja.json': ['application/json', '{}'] }[p]; } }), () => ({ 'Cache-Control': 'max-age=600' }));
  const p = await (await browser.newContext()).newPage();
  const etapy = [];
  for (let i = 0; i < 4; i += 1) {
    await p.goto('about:blank');
    await p.goto(`${z.adres}/podglad/`);
    await p.waitForFunction('window.gotowe');
    await p.waitForTimeout(pauza);
    etapy.push(log.splice(0).filter((x) => !x.includes('favicon')).join('+') || '-');
  }
  console.log(`POMIAR ${t.info().project.name} ${nazwa} ${pauza}: ${etapy.join(' | ')}`);
  await z.stop();
});
