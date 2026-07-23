# DEPLOY VERCEL AUTOMÁTICO — 2 OPÇÕES

---

## OPÇÃO 1: GitHub + Vercel Dashboard (Recomendado - 2 min)

### 1. Crie o repo no GitHub (navegador)
- Acesse: **github.com/new**
- Nome: `lanca-produto-digital`
- Público ✅
- **NÃO** inicialize com README/license/gitignore
- Create repository

### 2. Push do seu terminal
```bash
cd /c/Users/Administrator/_Projetos/lança-produto-digital
git push -u origin master
```

### 3. Conecte no Vercel
- Acesse: **vercel.com/new**
- Import Git Repository → Selecione `lanca-produto-digital`
- Framework: **Vite** (detecta auto)
- Build Command: `npm run build` ✅
- Output Directory: `dist` ✅
- Deploy

**Pronto.** URL: `https://lanca-produto-digital.vercel.app`

---

## OPÇÃO 2: Vercel CLI (1 comando)

```bash
# 1. Instale CLI (uma vez)
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy produção
cd /c/Users/Administrator/_Projetos/lança-produto-digital
vercel --prod
```

---

## COMANDO ÚNICO FUTURO (após 1º deploy)

Adicione no `package.json`:
```json
"scripts": {
  "deploy": "vercel --prod"
}
```

Depois: **`npm run deploy`** = deploy em 30s.

---

## VARIÁVEIS AMBIENTE VERCEL (se precisar)
Settings → Environment Variables:
| Nome | Valor |
|------|-------|
| `VITE_KIWIFY_URL` | `https://pay.kiwify.com.br/SEU_PRODUTO` |
| `VITE_GA_ID` | `G-XXXXXXXXXX` |

---

## CUSTOM DOMAIN (Opcional)
Vercel → Project → Settings → Domains → Add
- `lanca7dias.com` → A records: `76.76.21.21` + CNAME `cname.vercel-dns.com`

---

## CHECKLIST DEPLOY
☐ Repo GitHub criado e push feito  
☐ Vercel importado e deploy ok  
☐ URL funcionando (teste mobile + desktop)  
☐ `npm run build` local passa  
☐ Custom domain (se tiver) apontado  
☐ Analytics Vercel ativado (grátis)  

---

**Próximo:** Crie conta Kiwify → Suba o `.zip` → Cole link checkout na landing → Dia 1 completo.