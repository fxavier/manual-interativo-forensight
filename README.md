# Manual interativo do ForenSight

Manual do utilizador em React e Vite, com os ecrãs verdadeiros do programa, passo a passo. Funciona sem Internet.

## Ver

Abra `dist/index.html` com dois cliques. A pasta `dist` não vai para o git: numa cópia nova do repositório, faça primeiro `npm ci` e `npm run build`.

Para o entregar, copie a pasta `dist` inteira: as capturas estão em `dist/ecras`.

## Mudar

Precisa de Node 24. Este projeto não faz parte dos *workspaces* da raiz: tem o seu próprio `package-lock.json`.

```bash
npm ci
npm run dev      # vê as alterações à medida que escreve
npm test         # capturas, sítios apontados, ligações, câmara e pesquisa
npm run build    # refaz a pasta dist
```

| O quê | Onde |
|---|---|
| Textos, passos, permissões e percursos por perfil | `src/content.ts` |
| Capturas | `public/ecras` |
| Sítio que cada passo aponta | `src/recortes.json`, feito por `scripts/recortes.py` |
| Palco com a câmara, a tenda e o cursor | `src/Stage.tsx`, `src/camera.ts` |
| Cores, letras e movimento | `src/styles.css` |

Cada passo diz a captura e o que aponta nela. A forma mais simples é um retângulo: `#esquerda,topo,largura,altura`, em
pontos do ecrã capturado. O sítio tem de estar também em `src/recortes.json`, com a chave `captura|#...`. O script fá-lo
sozinho, mas precisa de uma pasta com os PNG originais e com o JSON dos elementos de cada um.

As capturas foram feitas com dados inventados, numa cópia de testes do programa, com telefones simulados.
# manual-interativo-forensight
