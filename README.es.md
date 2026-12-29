# TrustLens — antes de compartir, compruébalo en la fuente oficial

Piloto gratuito, sin registro: https://trustlens.camillodantas.com

TrustLens confronta una información (mensaje reenviado, teléfono, plazo, regla de un beneficio) con el organismo oficial responsable y muestra el extracto exacto, el enlace y la fecha de consulta junto al veredicto — o un honesto "evidencia insuficiente". Sin evidencia no significa falso, y TrustLens nunca promete verdad absoluta.

- 31 registros en 4 bases oficiales: Brasil, Estados Unidos, Japón y España
- Interfaz en portugués, inglés, español y japonés
- Motor de veredicto determinístico; la IA solo ayuda, no decide
- Piloto inicial de Success Makers, pre-ingresos — lo que necesitamos son verificaciones reales y tu retorno donde falle

---

<p align="center"><img src="assets/banner.svg" alt="TrustLens" width="100%"></p>

<h1 align="center">TrustLens</h1>

<p align="center"><strong>Pega una afirmación. Lee la fuente oficial junto a ella.</strong><br><strong>El veredicto sale de un analizador determinístico. Ningún modelo lo decide.</strong></p>

<p align="center"><a href="https://github.com/camillodantas/trustlens/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/camillodantas/trustlens"></a> <a href="https://github.com/camillodantas/trustlens/commits"><img alt="Last commit" src="https://img.shields.io/github/last-commit/camillodantas/trustlens"></a></p>

<p align="center"><a href="README.md">English</a> · <a href="README.pt.md">Português</a> · <strong>Español</strong></p>

En vivo: https://trustlens.camillodantas.com en portugués, inglés, español y japonés.

## Qué hace

| Estado | Significado |
|---|---|
| Supported | Un registro oficial respalda la afirmación |
| Conflicting | El registro oficial contradice la afirmación, o las fuentes oficiales no coinciden entre sí |
| Inconclusive | La base no lo resuelve. La herramienta se abstiene |
| Out of scope | Ningún registro cubre la afirmación |

## Comparado con una página de nota simple

| | Página de nota simple | Este repositorio |
|---|---|---|
| Número | Una nota mezclada | Notas separadas, con evidencia por prueba |
| Desconocido | Cuenta como fallo | Marcado como desconocido, nunca como fallo |

## Cómo funciona

```mermaid
flowchart LR
  A[Claim] --> B[Deterministic analyzer]
  B --> C[Official registry]
  C --> D[State with excerpt]
  D --> E[Source link and date]
```

## Pruébalo

```bash
python3 build.py
python3 -m http.server -d site
node test-analyzer.js
```
El registro tiene 31 fuentes oficiales: 13 de Brasil, 6 de Estados Unidos, 6 de Japón y 6 de España.

## Úsalo ahora

Abre https://trustlens.camillodantas.com y pega una afirmación. La página muestra el estado y el extracto oficial detrás de él.

Sin conexión, desde la raíz del repositorio:

```bash
node examples/check-claim.js "O prazo máximo do Leve Leite é 75 dias"
```

Salida real de una ejecución local el 21/12/2026:

```text
State: Supported
Reason: Claim is compatible with the verified proposition (subject/predicate/object, required terms, numbers, polarity).
```

El registro es pequeño y curado. Una afirmación fuera de él recibe abstención, nunca una adivinanza.

## Límites

Piloto con base curada y limitada. No es una búsqueda general en la web. La ausencia de evidencia no es falsedad.

## Autor

[Camillo Dantas](https://camillodantas.com) trabaja con SEO para sistemas de IA. Dirige Success Makers. Creó Citation Share y LLM Seeding. Escribió *SEO para Inteligências Artificiais*.

## Licencia

Licencia restrictiva. Véase [LICENSE](LICENSE).
