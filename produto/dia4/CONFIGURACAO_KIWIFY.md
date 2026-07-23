# CONFIGURAÇÃO KIWIFY — PASSO A PASSO (30 MIN)
## Do zero ao checkout funcionando

---

## 1. CRIAR CONTA (5 min)

1. Acesse: **kiwify.com.br**
2. Clique: **"Começar Grátis"**
3. Preencha:
   - Nome completo
   - CPF (pessoa física) ou CNPJ
   - Email (use um que você acessa sempre)
   - Senha forte
4. Confirme email (link na caixa de entrada)
5. **Pronto.** Dashboard liberado.

---

## 2. CADASTRAR PRODUTO (10 min)

### Menu lateral → **Produtos** → **"Novo Produto"**

#### Aba: **Básico**
| Campo | O que preencher |
|-------|-----------------|
| **Nome** | `[NOME DO SEU PRODUTO]` (ex: "Kit Organização Estudos Concurso") |
| **Tipo** | **Arquivo Digital** |
| **Preço** | `R$ [SEU PREÇO]` (ex: 97,00) |
| **Moeda** | BRL (Real) |
| **Descrição curta** | Copie do template: "Kit completo com checklist, planilha automática e 3 exemplos para organizar estudos de concurso em 48h." |
| **Imagem de capa** | 1200x628px — Canva template "Kiwify Capa" / cores: Cream/Noir/Ember |

#### Aba: **Entrega**
| Configuração | Valor |
|--------------|-------|
| **Tipo de entrega** | **Arquivo** |
| **Arquivo** | **UPLOAD DO SEU .ZIP** (Dia 2) — *máx 2GB* |
| **Ou link externo** | Cole seu link Google Drive/Dropbox (se arquivo > 2GB) |
| **Nome do arquivo para cliente** | `KIT_[NOME]_v1.0.zip` |

#### Aba: **Checkout**
| Configuração | Valor |
|--------------|-------|
| **Formas de pagamento** | ☑ **Pix** ☑ **Cartão de Crédito** ☑ **Boleto** |
| **Parcelamento** | Até **12x** (deixe padrão) |
| **Cupom de desconto** | Crie: `PRIMEIRA10` = 10% OFF (opcional) |
| **Página de sucesso** | Deixe padrão Kiwify OU coloque URL da sua página "Obrigado" |
| **E-mail de confirmação** | **ATIVE** → Personalize (veja template abaixo) |

#### Aba: **Avançado** (Opcional)
- **Afiliados:** Ative se quiser (comissão 30-50%)
- **Pixel Facebook/GA4:** Cole IDs se tiver (depois)
- **Webhook:** Para automações (Zapier/Make) — depois

---

## 3. E-MAIL DE CONFIRMAÇÃO — TEMPLATE (Cole na Kiwify)

**Assunto:** 🎁 Seu [NOME PRODUTO] chegou! (Acesso imediato)

```
Oi {{nome}}!

Pagamento confirmado ✅

Seu acesso ao **[NOME DO PRODUTO]** está liberado:

👉 {{link_download}}

---

### O que vem no seu kit:

✅ Guia Rápido (1 pág) — Leia em 2 min, saiba exatamente o que fazer
✅ Checklist Passo a Passo — Marque ✅, não pule nada
✅ Planilha/Template — Pronto pra usar
✅ 3 Exemplos Reais — Copie e adapte
✅ FAQ — Respostas pras dúvidas mais comuns
✅ Próximos Passos — Como escalar depois da 1ª venda

---

### Como começar AGORA:

1. Baixe o arquivo
2. Abra o **Guia Rápido** primeiro
3. Siga o **Checklist** item a item
4. Em 2h você tem seu produto pronto

---

### Qualquer coisa, só responder este e-mail.

Eu (ou minha equipe) lemos e respondemos pessoalmente.

Bora lá! 🚀

[SEU NOME]
[SEU WHATSAPP/INSTAGRAM]
[LINK COMUNIDADE - se tiver]

---

*P.S.: Se não recebeu o download em 5 min, verifique spam/lixo eletrônico. Qualquer coisa, me avisa aqui mesmo.*
```

> **Variáveis Kiwify:** `{{nome}}` `{{email}}` `{{produto}}` `{{valor}}` `{{link_download}}` `{{data_compra}}`

---

## 4. TESTE CRÍTICO — OBRIGATÓRIO (10 min)

### NÃO PULE. DINHEIRO REAL = CONFIANÇA REAL.

1. No produto → Botão **"Testar Checkout"**
2. Abre nova aba → Preencha:
   - Nome: **Seu nome**
   - Email: **Seu email real**
   - CPF: **Seu CPF**
   - Pagamento: **Pix** (aparece QR Code)
3. **Pague R$ 1,00** (seu Pix real)
4. Aguarde aprovação (segundos)
5. Verifique:
   - [ ] Email chegou na caixa de entrada (não spam)
   - [ ] Link de download funciona
   - [ ] Arquivo baixa completo
   - [ ] Abre normal (PDF/Planilha/Zip)
   - [ ] Conteúdo correto

### Se TUDO ✅ → **PUBLIQUE** (botão verde "Publicar Produto")

### Se ALGO FALHOU:
- Email não chegou → Spam? Reenvie teste. Configurações → Emails → Reenviar
- Link não baixa → Verifique se arquivo upou certo / link Drive público
- Arquivo corrompido → Re-uploade .zip testado localmente

---

## 5. LINKS IMPORTANTES (Guarde)

| O que | Onde achar |
|-------|------------|
| **Link Checkout Direto** | Produto → "Copiar link de checkout" → `https://pay.kiwify.com.br/[SEU_PRODUTO]` |
| **Link Página de Vendas Kiwify** | Produto → "Página de vendas" → `https://[SEU_PRODUTO].kiwify.com` |
| **Dashboard Vendas** | Menu lateral → **Vendas** (tempo real) |
| **Saque** | Menu lateral → **Financeiro** → **Solicitar Saque** (Pix 1 dia útil) |

---

## 6. CHECKLIST FINAL DIA 4

☐ Conta Kiwify criada e verificada  
☐ Produto cadastrado (nome, preço, descrição, capa)  
☐ Arquivo .zip upado OU link Drive configurado  
☐ Checkout: Pix + Cartão + Boleto ativos  
☐ Email de confirmação personalizado (template acima)  
☐ **TESTE REAL R$ 1,00 APROVADO** ← MAIS IMPORTANTE  
☐ Produto **PUBLICADO** (botão verde)  
☐ Link checkout copiado → Colado na página de vendas (Dia 3)  
☐ Botão CTA da página aponta pro checkout Kiwify  
☐ Testou clique no botão da página → Abre checkout → Tudo ok  

---

## DICAS DE OURO KIWIFY

1. **Saque diário:** Configure saque automático diário (Financeiro → Configurações). Cai no Pix 1 dia útil.
2. **Chargeback:** Kiwify cobre (eles assumem risco). Você recebe líquido.
3. **Suporte:** Chat no painel (canto inf dir) — responde em minutos, em PT-BR.
4. **Afiliados:** Ative depois da 1ª venda. Comissão 40% atrai bons afiliados.
5. **Upsell:** No "Avançado" → "Oferta de upsell" — configure produto complementar (Dia 7).

---

## ALTERNATIVA: GUMROAD (Se não quiser Kiwify)

| Passo | Gumroad |
|-------|---------|
| Conta | gumroad.com → "Start Selling" (email + senha) |
| Produto | "New Product" → Digital → Upload .zip |
| Preço | "$XX" → "Add a discount" se quiser |
| Checkout | Automático (Stripe) — Pix não nativo (só cartão/PayPal) |
| Saque | **7-14 dias** (Stripe Brasil) → Conta bancária |
| Entrega | Automática (link na tela + email) |
| Taxa | 10% + $0.30/venda |

**Veredito:** Kiwify > Gumroad para Brasil (saque rápido, Pix nativo, suporte PT-BR).

---

**Dia 4 completo. Checkout rodando. Dia 5 = Tráfego.** 🚀