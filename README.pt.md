# TrustLens — antes de compartilhar, confira na fonte oficial

Piloto gratuito, sem cadastro: https://trustlens.camillodantas.com

O TrustLens confronta uma informação (mensagem repassada, telefone, prazo, regra de benefício) com o órgão oficial responsável e mostra o trecho exato, o link e a data da consulta ao lado do veredito — ou um honesto "evidência insuficiente". Sem evidência não significa falso, e o TrustLens nunca promete verdade absoluta.

- 31 registros em 4 bases oficiais: Brasil, Estados Unidos, Japão e Espanha
- Interface em português, inglês, espanhol e japonês
- Motor de veredito determinístico; a IA só ajuda, não decide
- Piloto inicial da Success Makers, pré-receita — o que precisamos é de verificações reais e do seu retorno onde falhar

---

<p align="center"><img src="assets/banner.svg" alt="TrustLens" width="100%"></p>

<h1 align="center">TrustLens</h1>

<p align="center"><strong>Cole uma afirmação. Leia a fonte oficial ao lado dela.</strong><br><strong>O veredito vem de um analisador determinístico. Nenhum modelo decide.</strong></p>

<p align="center"><a href="https://github.com/camillodantas/trustlens/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/camillodantas/trustlens"></a> <a href="https://github.com/camillodantas/trustlens/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/camillodantas/trustlens"></a></p>

<p align="center"><a href="README.md">English</a> · <strong>Português</strong> · <a href="README.es.md">Español</a></p>

Ao vivo: https://trustlens.camillodantas.com em português, inglês, espanhol e japonês.

## O que faz

| Estado | Significado |
|---|---|
| Supported | Um registro oficial sustenta a afirmação |
| Conflicting | O registro oficial contradiz a afirmação, ou as fontes oficiais discordam entre si |
| Inconclusive | A base não resolve. A ferramenta se abstém |
| Out of scope | Nenhum registro cobre a afirmação |

## Comparado com uma página de nota simples

| | Página de nota simples | Este repositório |
|---|---|---|
| Número | Uma nota misturada | Notas separadas, com evidência por teste |
| Desconhecido | Conta como falha | Marcado como desconhecido, nunca como falha |

## Como funciona

```mermaid
flowchart LR
  A[Claim] --> B[Deterministic analyzer]
  B --> C[Official registry]
  C --> D[State with excerpt]
  D --> E[Source link and date]
```

## Teste

```bash
python3 build.py
python3 -m http.server -d site
node test-analyzer.js
```
O registro tem 31 fontes oficiais: 13 do Brasil, 6 dos Estados Unidos, 6 do Japão e 6 da Espanha.

## Use agora

Abra https://trustlens.camillodantas.com e cole uma afirmação. A página mostra o estado e o trecho oficial por trás dele.

Offline, na raiz do repositório:

```bash
node examples/check-claim.js "O prazo máximo do Leve Leite é 75 dias"
```

Saída real de uma execução local em 21/12/2026:

```text
State: Supported
Reason: Claim is compatible with the verified proposition (subject/predicate/object, required terms, numbers, polarity).
```

O registro é pequeno e curado. Afirmação fora dele recebe abstenção, nunca um chute.

## Limites

Piloto com base curada e limitada. Não é busca geral na web. Ausência de evidência não é falsidade.

## Autor

[Camillo Dantas](https://camillodantas.com) trabalha com SEO para sistemas de IA. Lidera a Success Makers. Criou o Citation Share e o LLM Seeding. Escreveu *SEO para Inteligências Artificiais*.

## Licença

Licença restritiva. Veja [LICENSE](LICENSE).
