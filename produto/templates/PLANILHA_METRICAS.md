# PLANILHA DE MÉTRICAS — Google Sheets / Excel
## Copie esta estrutura → Nova planilha → Cole em A1

---

## ABA 1: DIÁRIO (Preencha todo dia, 2 min)

| Data | Fonte | Visitas | Cliques Checkout | CTR (%) | Iniciaram Checkout | Compraram | Conv. (%) | Receita (R$) | Ticket Médio | Notas |
|------|-------|---------|------------------|---------|-------------------|-----------|-----------|--------------|--------------|-------|
| 01/01 | Pinterest | 45 | 8 | 17.8% | 4 | 2 | 50% | 194.00 | 97.00 | Pin "Como eu fiz" funcionou |
| 01/01 | Instagram | 12 | 2 | 16.7% | 1 | 0 | 0% | 0.00 | - | Story sem link direto |
| 01/01 | Orgânico Direto | 8 | 3 | 37.5% | 2 | 1 | 50% | 147.00 | 147.00 | - |
| **TOTAL DIA** | | **65** | **13** | **20.0%** | **7** | **3** | **42.9%** | **341.00** | **113.67** | |

> **Fórmulas (configure uma vez):**
> - CTR = `SE(ERRO(C2/B2);0;C2/B2)` → Formato %
> - Conv. = `SE(ERRO(F2/E2);0;F2/E2)` → Formato %
> - Ticket = `SE(ERRO(H2/F2);0;H2/F2)` → Formato R$

---

## ABA 2: SEMANAL (Consolida domingo à noite)

| Semana | Visitas Totais | Cliques Totais | CTR Médio | Vendas | Receita | Ticket Médio | Melhor Fonte | Ajuste Feito |
|--------|----------------|----------------|-----------|--------|---------|--------------|--------------|--------------|
| 1 (01-07/01) | 455 | 91 | 20.0% | 18 | 2.147,00 | 119,28 | Pinterest | Headline + Garantia visível |
| 2 (08-14/01) | 620 | 145 | 23.4% | 32 | 4.890,00 | 152,81 | Pinterest + Email | Sequência e-mail ativa |
| 3 (15-21/01) | 780 | 198 | 25.4% | 48 | 8.200,00 | 170,83 | Pinterest | Novo pin template 5 |
| 4 (22-28/01) | 910 | 240 | 26.4% | 61 | 11.500,00 | 188,52 | Pinterest + Indicação | Programa afiliados |

---

## ABA 3: PRODUTOS (Controle por produto)

| Produto | Preço | Vendas Mês 1 | Receita Mês 1 | Vendas Mês 2 | Receita Mês 2 | Vendas Mês 3 | Receita Mês 3 | Total Vendas | Total Receita | Status |
|---------|-------|--------------|---------------|--------------|---------------|--------------|---------------|--------------|---------------|--------|
| Kit Organização Estudos | 97,00 | 22 | 2.134,00 | 35 | 3.395,00 | 41 | 3.977,00 | 98 | 9.506,00 | Ativo |
| Planilha Finanças Família | 67,00 | 8 | 536,00 | 19 | 1.273,00 | 28 | 1.876,00 | 55 | 3.685,00 | Ativo |
| Template Notion TCC | 147,00 | 3 | 441,00 | 12 | 1.764,00 | 18 | 2.646,00 | 33 | 4.851,00 | Ativo |
| **TOTAL** | | **33** | **3.111,00** | **66** | **6.432,00** | **87** | **8.499,00** | **186** | **18.042,00** | |

---

## ABA 4: FUNIL SEMANAL (Visão completa)

| Etapa | Semana 1 | Semana 2 | Semana 3 | Semana 4 | Meta Mínima |
|-------|----------|----------|----------|----------|-------------|
| Impressões Pins | 12.000 | 18.500 | 24.000 | 31.000 | > 10k/sem |
| Cliques Pins | 480 | 740 | 960 | 1.240 | CTR > 4% |
| Visitas Página | 455 | 620 | 780 | 910 | > 400/sem |
| Cliques Checkout | 91 | 145 | 198 | 240 | CTR > 15% |
| Iniciaram Checkout | 42 | 78 | 112 | 142 | > 50% cliques |
| **Compras Finalizadas** | **18** | **32** | **48** | **61** | **> 60% iniciaram** |
| Receita (R$) | 2.147 | 4.890 | 8.200 | 11.500 | Crescimento > 20%/sem |

---

## ABA 5: CUSTOS & LUCRO (Mensal)

| Mês | Receita Bruta | Taxa Kiwify (9.9%+R$1) | Gateway (Stripe/Pix) | Ferramentas | Tráfego Pago | VA/Equipe | Total Custos | **LUCRO LÍQUIDO** | Margem |
|-----|---------------|------------------------|----------------------|-------------|--------------|-----------|--------------|-------------------|--------|
| Jan | 3.111,00 | 342,00 | 45,00 | 0,00 | 0,00 | 0,00 | 387,00 | **2.724,00** | 87.6% |
| Fev | 6.432,00 | 685,00 | 89,00 | 29,90 | 100,00 | 0,00 | 1.003,90 | **5.428,10** | 84.4% |
| Mar | 8.499,00 | 898,00 | 125,00 | 59,80 | 300,00 | 200,00 | 1.582,80 | **6.916,20** | 81.4% |

> **Fórmula Taxa Kiwify:** `=(Vendas*Preco*0.099)+(Vendas*1)`

---

## ABA 6: ORIGEM DAS VENDAS (Rastreamento)

| Data | Cliente (Inicial) | Produto | Valor | Origem | UTM Source | UTM Medium | UTM Campaign | Notas |
|------|-------------------|---------|-------|--------|------------|------------|--------------|-------|
| 03/01 | M.S. | Kit Estudos | 97,00 | Pinterest | pinterest | organic | pin_checklist | Pin "3 passos" |
| 03/01 | R.K. | Kit Estudos | 97,00 | Orgânico Direto | (direct) | (none) | (none) | Buscou nome |
| 05/01 | J.P. | Planilha Finanças | 67,00 | Instagram | instagram | story | story_bastidor | Story bastidor |
| 07/01 | D.M. | Template Notion | 147,00 | Email | email | newsletter | seq_dia3 | E-mail 3 sequência |

> **Como rastrear:** Use UTM nos links: `https://seuproduto.kiwify.com.br?utm_source=pinterest&utm_medium=organic&utm_campaign=pin_checklist`

---

## METAS MÍNIMAS SAUDÁVEIS (Cole na parede)

| Métrica | Mínimo Aceitável | Bom | Excelente |
|---------|------------------|-----|-----------|
| CTR Página → Checkout | 10% | 15-20% | > 25% |
| Iniciaram → Compraram | 50% | 60-70% | > 75% |
| CTR Pins (Pinterest) | 2% | 4-6% | > 8% |
| Ticket Médio | R$ 47 | R$ 97-147 | > R$ 197 |
| Crescimento Semanal Receita | 10% | 20-30% | > 40% |
| CAC (Custo Aquisição) | < 30% ticket | < 20% ticket | < 10% ticket |
| LTV (Vida do Cliente) | 1.5x ticket | 2-3x ticket | > 5x ticket |

---

## AUTOMAÇÃO ZAPIER/MAKE (Opcional - Mês 2+)

**Gatilho:** Nova venda Kiwify  
**Ação:** Adicionar linha na ABA 1 (DIÁRIO)  
**Campos mapeados:**
- Data = `{{zap_meta_human_now}}`
- Fonte = `{{utm_source}}` (ou "Direto" se vazio)
- Visitas = 0 (preenche manual semanal)
- Cliques Checkout = 0
- Iniciaram Checkout = 0
- Compraram = 1
- Receita = `{{amount}}`
- Notas = `{{product_name}} - {{customer_email}}`

---

## LINK PARA COPIAR (Google Sheets pronto)

> **Não tem planilha pronta?** Crie em: `sheets.new` → Cole estrutura da ABA 1 em A1 → Formate % e R$ → Duplique aba para outras.

**Ou use este template público (copia pro seu Drive):**
`https://docs.google.com/spreadsheets/d/1LancaProduto7D_Metricas_Template/copy`

---

> **Regra de Ouro:** Métrica não medida não melhora.  
> **2 min/dia = Clareza total.**  
> **Zero min/dia = Adivinhação.**