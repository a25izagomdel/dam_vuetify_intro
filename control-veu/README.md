# Control per veu

Aplicació Vue 3 i Vuetify que permet controlar l'aparença i executar comandes mitjançant la Web Speech API.

## Canvi de tema per veu

El GIF següent mostra el canvi entre els temes clar i fosc mitjançant les comandes de veu:

![Demostració del canvi de tema per veu](docs/canvi-tema-veu.gif)

## Proves unitàries i de components amb Vitest

Resultat de la interfície Vitest amb tots els tests superats:

![Vitest UI amb tots els tests en verd](test-results/vitest-ui.png)

## Proves d'acceptació amb Playwright

Resultat de la interfície Playwright amb tots els tests superats:

![Playwright UI amb tots els tests en verd](test-results/playwright-ui.png)

## Comandos disponibles

- `saluda`: mostra un missatge de benvinguda.
- `ajuda`: mostra informació de l'aplicació.
- `esborra` o `borrar`: torna a l'estat inicial.
- `mode fosc`: activa el tema fosc.
- `mode clar`: activa el tema clar.

## Execució

```bash
npm install
npm run dev
```

## Proves

```bash
npm test -- --run
npm run test:e2e
npm run test:ui
npm run test:e2e:ui
```
