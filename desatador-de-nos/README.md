
# Médico Desatador de Nós — Site (Next.js + Tailwind)

## Como implantar na Vercel
1. Faça fork/importe este repositório para o seu GitHub.
2. Em https://vercel.com/new, selecione o repositório e confirme o deploy padrão.
3. Após o primeiro deploy, em **Settings → Domains**, adicione:
   - `victorcortes.com.br`
   - `www.victorcortes.com.br`

### Ajuste de DNS na Locaweb
No painel https://painel-dns.locaweb.com.br/victorcortes.com.br crie/edite:
- **CNAME** para `www` → `cname.vercel-dns.com.`
- **A** para `@` (raiz) → `76.76.21.21` (edge da Vercel)

> Obs.: se a Locaweb suportar ALIAS/ANAME, você pode usar o alvo raiz recomendado pela Vercel. 
> TTL sugerido: 300–3600. Após a propagação, ative o SSL automático no painel da Vercel.

## Personalização rápida
Edite `app/config.ts`:
- `phoneDisplay`, `whatsappLink`, `email`, `crm`, `baseCity`

## Dev
```bash
npm i
npm run dev
```

## Build local
```bash
npm run build && npm start
```
