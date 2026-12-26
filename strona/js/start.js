import { pokazWersje } from './ekran.js';
import { napisy } from './wersja.js';

window.wersjaStrony.then(({ tresc, zgodna }) => pokazWersje(napisy(tresc), zgodna));
