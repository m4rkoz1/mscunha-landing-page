# mscunha.cc — site de serviços

Landing page em HTML, CSS e JavaScript puros para divulgar serviços de
**sites profissionais, aplicativos web e Android e automações de escritório**.

## Como abrir

Basta dar duplo clique em `index.html` — não precisa instalar nada.

Para servir localmente (recomendado para testar o formulário e o cache):

```powershell
# na pasta do projeto
python -m http.server 8000
# depois abra http://localhost:8000
```

## Estrutura

```
index.html              página completa (hero, serviços, projetos, sobre, contato)
css/styles.css          estilos, layout responsivo e animações
js/main.js              interações, formulário -> WhatsApp e efeitos de movimento
assets/favicon.svg      logo/favicon da marca
assets/projetos/*.jpg   capturas de tela dos projetos do portfólio
Dockerfile              imagem nginx para deploy no Easypanel
nginx.conf              configuração do servidor (cache, gzip, healthcheck)
```

## Contato já configurado

- WhatsApp: **(21) 99861-3487** (`5521998613487` no formato internacional)
- E-mail: **contato@mscunha.cc**
- Atendimento: segunda a sexta, 9h às 18h · Rio de Janeiro, remoto para todo o Brasil

## Logo

O símbolo é um "m" geométrico desenhado em SVG (não depende de fonte) e aparece
no cabeçalho, no rodapé e no favicon. Para ajustar:

- Cabeçalho e rodapé: `index.html`, classe `.brand-mark`.
- Favicon: `assets/favicon.svg`.
- Tamanho/cores: `css/styles.css`, bloco `.brand-mark`.

## Efeitos de movimento

- Headline revelada palavra por palavra na entrada.
- Faixa escura em movimento contínuo (pausa ao passar o mouse).
- Brilho suave que segue o cursor na seção inicial.
- Paralaxe leve do hero ao rolar.
- Barra de progresso de leitura no topo.
- Contadores que sobem quando entram na tela.
- Cards de projeto com tilt 3D e zoom na imagem.
- Botões magnéticos (seguem levemente o cursor).

Todos respeitam `prefers-reduced-motion` e são desativados em telas de toque.

## O que personalizar

| O que | Onde |
|---|---|
| Nome da marca | `index.html` — classe `.brand` (topo e rodapé), título e JSON-LD |
| Número do WhatsApp | `index.html` (4 links) e `js/main.js` (`WHATSAPP_NUMBER`) |
| E-mail e localização | `index.html` — seção Contato, rodapé e JSON-LD |
| Serviços e textos | `index.html` — seções `#servicos`, `#sobre` |
| Projetos do portfólio | `index.html` — seção `#projetos` e imagens em `assets/projetos/` |
| Números de destaque | `index.html` — `<dl class="stats">` (valores ilustrativos) |
| Cores e fontes | `css/styles.css` — bloco `:root` |

O número do WhatsApp deve estar no formato internacional **só com dígitos**:
`55` + DDD + número.

### Trocar ou adicionar um projeto

1. Coloque a captura de tela em `assets/projetos/` (formato 10:7, ex.: 984×700).
2. Copie um bloco `<a class="project-card ...">` na seção `#projetos`.
3. Ajuste o link, a imagem, o nome, a descrição e as tags.

## Detalhes técnicos

- Layout responsivo (desktop, tablet e celular) com menu acessível.
- Animações de entrada com `IntersectionObserver`.
- Formulário valida os campos e monta a mensagem, abrindo o WhatsApp —
  nenhum dado é enviado a servidores.
- Imagens do portfólio com `loading="lazy"` e dimensões declaradas.
- Fontes do Google com fallback para fontes do sistema.
- `scroll-margin-top` evita que o cabeçalho fixo cubra os títulos ao navegar.

## Deploy no Easypanel (Dockerfile)

O repositório já está pronto para o Easypanel:

- **Repositório:** `https://github.com/m4rkoz1/mscunha-landing-page`
- **Build:** Dockerfile na raiz (`/Dockerfile`)
- **Porta do container:** `80`
- **Healthcheck:** `GET /healthz`

Passo a passo:

1. No Easypanel, crie um projeto e adicione um serviço do tipo **App**.
2. Em **Source**, escolha **GitHub** e selecione `m4rkoz1/mscunha-landing-page`, branch `main`.
3. Em **Build**, selecione **Dockerfile** e use o caminho `Dockerfile`.
4. Em **Domains**, adicione `mscunha.cc` (e `www.mscunha.cc`) e ative o HTTPS.
5. Faça o deploy.

No DNS, aponte o domínio para o IP do servidor do Easypanel. Se estiver usando
Cloudflare, o registro pode ficar proxied (nuvem laranja) com SSL em **Full**.

Para testar a imagem na sua máquina (precisa do Docker):

```powershell
docker build -t mscunha .
docker run --rm -p 8080:80 mscunha
# abra http://localhost:8080
```

## Próximos passos possíveis

- Publicar grátis no Netlify, Vercel ou GitHub Pages.
- Apontar o domínio `mscunha.cc` (e usar `www`) para a hospedagem.
- Trocar "80+", "8" e "95%" por números reais.
- Adicionar um projeto de app Android ao portfólio (nome, print e link da Play Store).
- Adicionar depoimentos de clientes e um estudo de caso por projeto.
