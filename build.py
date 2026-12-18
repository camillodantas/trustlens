#!/usr/bin/env python3
import json, os, html
BASE=os.path.join(os.path.dirname(os.path.abspath(__file__)),"site")
os.makedirs(BASE+"/records",exist_ok=True)
D="2026-12-18"
SIC="https://sp156.prefeitura.sp.gov.br/portal/servicos/informacao?conteudo=932"
MUD="https://sp156.prefeitura.sp.gov.br/portal/servicos/informacao?servico=3670"
LEI="https://sp156.prefeitura.sp.gov.br/portal/servicos/informacao?t=&a=NTgx&conteudo=2461"
CER="https://sp156.prefeitura.sp.gov.br/portal/servicos/informacao?servico=3587"
CAN="https://sp156.prefeitura.sp.gov.br/portal/outros-canais-de-atendimento"
MOO="https://prefeitura.sp.gov.br/web/mooca/quadro_de_servicos"
def r(id,cat,svc,claim,excerpt,url,state="Supported",just="Primary official SP156 service page states this directly.",upd=None):
    return {"id":id,"version":1,"category":cat,"service":svc,"claim":claim,"state":state,"justification":just,"consulted_on":D,"source":{"publisher":"Prefeitura de São Paulo — Portal SP156","url":url,"exact_excerpt_pt":excerpt,"page_updated":upd}}
records=[
r("TL-SP-001","Documents & requirements","Citizen Information Service (SIC)","To request public information from São Paulo city hall, you must provide your full name, e-mail or physical address, a clear description, and a CPF number or another valid ID.","Nome completo; E-mail ou endereço físico; Descrição clara e objetiva da informação desejada. Documentos necessários: Número do CPF ou outro documento de identificação válido como CNH, passaporte, RG, entre outros.",SIC,upd="2025-10-21"),
r("TL-SP-002","Deadlines","Citizen Information Service (SIC)","The initial response to a public-information request takes up to 20 days, extendable by 10 more days.","Resposta inicial: até 20 dias, prorrogáveis por mais 10 dias.",SIC,upd="2025-10-21"),
r("TL-SP-003","Channels","Citizen Information Service (SIC)","A public-information request can be filed via the e-SIC system, by letter, or in person.","A solicitação pode ser realizada via Sistema e-SIC, carta ou presencialmente.",SIC,upd="2025-10-21"),
r("TL-SP-004","Documents & requirements","Free tree seedlings","Requesting free tree seedlings requires attaching an official photo ID copy and a recent IPTU property-tax document or proof of IPTU exemption.","Documento oficial com foto do solicitante - anexar cópia no formulário; IPTU recente do imóvel onde será realizado o plantio ou documento que comprove a isenção do IPTU - anexar no formulário.",MUD,upd="2025-11-17"),
r("TL-SP-005","Deadlines","Free tree seedlings","The maximum deadline for the free tree-seedling service is 30 days.","PRAZO MÁXIMO: 30 dias.",MUD,upd="2025-11-17"),
r("TL-SP-006","Channels","Free tree seedlings","Free tree seedlings are requested electronically through the SP156 portal.","Eletrônico: Portal de Atendimento SP156 (você já está aqui!).",MUD,upd="2025-11-17"),
r("TL-SP-007","Documents & requirements","Leve Leite milk program","Leve Leite enrollment requires the child's ID or birth certificate (original), the guardian's ID (original), and proof of the delivery address.","Documento de identificação ou certidão de nascimento da criança – original; Documento de identificação do responsável (RG, CPF, CNH ou RNE) – original; Comprovante de endereço completo do local em que o leite será entregue.",LEI,upd="2026-10-20"),
r("TL-SP-008","Deadlines","Leve Leite milk program","The maximum deadline for Leve Leite enrollment is 75 days.","PRAZO MÁXIMO: 75 dias.",LEI,upd="2026-10-20"),
r("TL-SP-009","Channels","Leve Leite milk program","Enrolled children apply in person at their school unit; waitlist participation is automatic for CadÚnico families in São Paulo.","Presencial: Unidade escolar em que a criança está matriculada. A participação é automática quando a família entra na fila de espera por uma vaga na Rede Municipal de Ensino para quem tiver CadÚnico no município de São Paulo.",LEI,upd="2026-10-20"),
r("TL-SP-010","Documents & requirements","Environmental negative certificate","The environmental certificate requires a scanned CPF/CNPJ copy, official photo ID, and a copy of the IPTU or property registration.","Cópia digitalizada do CPF ou CNPJ; Documento oficial de identificação com foto (RG, CNH). Cópia simples ou digitalizada do IPTU ou da Matrícula do Imóvel.",CER,upd="2026-08-27"),
r("TL-SP-011","Deadlines","Environmental negative certificate","The environmental certificate takes up to 30 business days after proof of payment.","30 dias úteis para análise das informações e expedição da certidão após a comprovação de pagamento.",CER,upd="2026-08-27"),
r("TL-SP-012","Channels","Environmental negative certificate","The environmental certificate is requested electronically through the SP156 portal.","Eletrônico: Portal de Atendimento SP156 (você já está aqui).",CER,upd="2026-08-27"),
r("TL-SP-013","Channels","SP156 phone channel 0800-011-0156","From outside São Paulo city, 0800-011-0156 works only from landlines in Greater São Paulo.","Se você está fora de São Paulo, ligue 0800-011-0156, somente para telefones fixos instalados na Grande São Paulo",CAN,state="Conflicting",just="Official pages conflict: SP156 channels page says landlines only; Mooca subprefecture service chart says landlines and DDD 11 mobile phones: 'ligue 0800-011-0156 (somente para telefones fixos e celulares DDD 11)' — "+MOO),
]

SCHEMA={
"TL-SP-001":{"proposition":{"subject":"public information request SIC","predicate":"requires","object":"full name email address description CPF ID","polarity":1},"variants":["documentos sic informacao publica cpf nome email","what documents request public information"],"required_terms":[["sic","informacao","information"],["documento","documentos","cpf","nome","email"]],"entities":["SIC","e-SIC"],"numbers":[],"conditions":[]},
"TL-SP-002":{"proposition":{"subject":"SIC initial response","predicate":"takes up to","object":"20 days extendable 10","polarity":1},"variants":["prazo resposta sic 20 dias prorrogavel 10","sic response deadline 20 days"],"required_terms":[["sic","informacao","information"],["prazo","resposta","deadline","response"]],"entities":["SIC"],"numbers":["20","10"],"conditions":["extendable by 10 more days"]},
"TL-SP-003":{"proposition":{"subject":"public information request","predicate":"filed via","object":"e-SIC letter in person","polarity":1},"variants":["canal sic e-sic carta presencial","file information request channel"],"required_terms":[["sic","informacao","information"],["canal","carta","presencial","eletronico","channel"]],"entities":["SIC","e-SIC"],"numbers":[],"conditions":[]},
"TL-SP-004":{"proposition":{"subject":"free tree seedlings request","predicate":"requires","object":"photo ID IPTU document","polarity":1},"variants":["documentos muda arvore gratis iptu foto","seedlings documents iptu"],"required_terms":[["muda","mudas","seedling","seedlings","arvore"],["documento","documentos","iptu","foto"]],"entities":["IPTU"],"numbers":[],"conditions":[]},
"TL-SP-005":{"proposition":{"subject":"free tree seedlings service","predicate":"maximum deadline","object":"30 days","polarity":1},"variants":["prazo muda arvore 30 dias","seedlings deadline 30 days"],"required_terms":[["muda","mudas","seedling","seedlings","arvore"],["prazo","deadline","dias","days"]],"entities":[],"numbers":["30"],"conditions":[]},
"TL-SP-006":{"proposition":{"subject":"free tree seedlings","predicate":"requested via","object":"SP156 portal electronic","polarity":1},"variants":["canal muda sp156 eletronico portal","seedlings channel portal"],"required_terms":[["muda","mudas","seedling","seedlings"],["canal","portal","eletronico","sp156"]],"entities":["SP156"],"numbers":[],"conditions":[]},
"TL-SP-007":{"proposition":{"subject":"Leve Leite enrollment","predicate":"requires","object":"child ID birth certificate guardian ID proof address","polarity":1},"variants":["documentos leve leite crianca responsavel endereco certidao","leve leite documents child guardian"],"required_terms":[["leite","milk"],["documento","documentos","certidao","responsavel","endereco"]],"entities":["Leve Leite"],"numbers":[],"conditions":["original documents"]},
"TL-SP-008":{"proposition":{"subject":"Leve Leite enrollment","predicate":"maximum deadline","object":"75 days","polarity":1},"variants":["prazo leve leite 75 dias inscricao","leve leite deadline 75 days enrollment"],"required_terms":[["leite","milk"],["prazo","deadline","dias","days","inscricao","enrollment"]],"entities":["Leve Leite"],"numbers":["75"],"conditions":[]},
"TL-SP-009":{"proposition":{"subject":"Leve Leite application","predicate":"in person at","object":"school unit automatic waitlist CadUnico","polarity":1},"variants":["canal leve leite escola presencial cadunico fila","leve leite school channel"],"required_terms":[["leite","milk"],["escola","school","presencial","canal","cadunico"]],"entities":["Leve Leite","CadÚnico"],"numbers":[],"conditions":["family in CadÚnico waitlist"]},
"TL-SP-010":{"proposition":{"subject":"environmental certificate","predicate":"requires","object":"CPF CNPJ photo ID IPTU property registration","polarity":1},"variants":["documentos certidao ambiental cpf cnpj iptu","environmental certificate documents"],"required_terms":[["certidao","certificate","ambiental","environmental"],["documento","documentos","cpf","cnpj","iptu"]],"entities":["IPTU"],"numbers":[],"conditions":[]},
"TL-SP-011":{"proposition":{"subject":"environmental certificate","predicate":"takes up to","object":"30 business days after payment","polarity":1},"variants":["prazo certidao ambiental 30 dias uteis pagamento","environmental certificate deadline 30 business days"],"required_terms":[["certidao","certificate","ambiental","environmental"],["prazo","deadline","dias","days","pagamento"]],"entities":[],"numbers":["30"],"conditions":["after proof of payment"]},
"TL-SP-012":{"proposition":{"subject":"environmental certificate","predicate":"requested via","object":"SP156 portal electronic","polarity":1},"variants":["canal certidao ambiental sp156 eletronico","environmental certificate channel portal"],"required_terms":[["certidao","certificate","ambiental"],["canal","portal","eletronico","sp156"]],"entities":["SP156"],"numbers":[],"conditions":[]},
"TL-SP-013":{"proposition":{"subject":"0800-011-0156 outside Sao Paulo city","predicate":"works only from","object":"landlines Greater Sao Paulo","polarity":1},"variants":["0800 funciona celular fora sao paulo telefone fixo grande","sp156 phone mobile landline outside"],"required_terms":[["0800","telefone","phone","celular","mobile","fixo"],["funciona","works","fora","outside","celular","mobile"]],"entities":["0800-011-0156","SP156"],"numbers":["08000110156"],"conditions":["outside São Paulo city","Greater São Paulo"]},
}
for _r in records: _r["schema"]=SCHEMA[_r["id"]]
json.dump({"product":"TrustLens pilot — São Paulo","version":1,"generated_on":D,"method":"Deterministic hybrid analyzer over human-curated base, no LLM. Each claim checked against primary official source; exact excerpt preserved; states Supported/Conflicting/Inconclusive/Out of scope.","records":records},open(BASE+"/records.json","w"),ensure_ascii=False,indent=2)
css="body{font-family:Poppins,system-ui,sans-serif;background:#0c1011;color:#e8f6fa;margin:0;padding:32px;max-width:980px;margin:auto}a{color:#00cfff}h1{font-size:42px}.tag{color:#00cfff;letter-spacing:2px;text-transform:uppercase;font-size:13px}.card{background:#121a1d;border:1px solid #1e2c31;border-radius:14px;padding:20px;margin:14px 0}.state{font-weight:700}.Supported{color:#3ddc97}.Conflicting{color:#ffb347}blockquote{border-left:3px solid #00cfff;margin:12px 0;padding-left:14px;color:#c9d8dd}small{color:#8fa6ad}"
cards=""
for x in records:
    cards+=f'<div class="card"><small>{x["id"]} · v{x["version"]} · {html.escape(x["category"])} · {html.escape(x["service"])}</small><h3>{html.escape(x["claim"])}</h3><p class="state {x["state"]}">{x["state"]}</p><blockquote>{html.escape(x["source"]["exact_excerpt_pt"])}</blockquote><p>{html.escape(x["justification"])}</p><small>Consulted {D} · Source: <a href="{x["source"]["url"]}">{x["source"]["url"]}</a></small></div>'
    page=f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{x["id"]} — TrustLens</title><style>{css}</style></head><body><p class="tag">TrustLens record</p><h1>{x["id"]}</h1>{cards.split("</div>")[-2] if False else ""}<div class="card"><small>{x["category"]} · {html.escape(x["service"])} · version {x["version"]}</small><h3>{html.escape(x["claim"])}</h3><p class="state {x["state"]}">{x["state"]}</p><blockquote>{html.escape(x["source"]["exact_excerpt_pt"])}</blockquote><p>{html.escape(x["justification"])}</p><small>Consulted {D} · <a href="{x["source"]["url"]}">Primary official source</a> · <a href="../records.json">JSON</a> · <a href="../">All records</a></small></div></body></html>'
    open(f'{BASE}/records/{x["id"]}.html',"w").write(page)

ANALYZER = """
<section class=card id=analyzer aria-label='Check a claim'>
<h2 style='font-size:32px;margin:4px 0'>Check a claim now — analysis tool</h2>
<p style='font-size:19px'>Paste a claim about a São Paulo city service. TrustLens extracts numbers, negation and conditions, retrieves verified records, checks compatibility, and shows <strong>why</strong> — or abstains.</p>
<p><small><strong>Method label:</strong> deterministic hybrid analyzer over a human-curated base (13 records, primary official sources, 2026-12-18). <strong>No LLM.</strong> A pasted URL is stored as reference only and is <strong>never fetched</strong>. No match = Inconclusive / Out of scope, never a guess.</small></p>
<label for=q style='font-size:19px;font-weight:700'>Your claim (text; URL optional as reference)</label>
<textarea id=q rows=3 style='width:100%;font-size:20px;padding:14px;border-radius:10px;box-sizing:border-box' placeholder='Example: 0800-011-0156 funciona de celular fora de São Paulo?'></textarea>
<button id=go style='font-size:22px;font-weight:700;padding:14px 28px;border-radius:10px;background:#00cfff;color:#04141a;border:0;cursor:pointer;margin:12px 0'>Analyze evidence</button>
<div aria-label='Public acceptance tests'>
<p><small>Public acceptance tests — click to run:</small></p>
<button class=ex data-expect='Conflicting' data-q='0800-011-0156 funciona de celular fora de São Paulo?'>1 · SP156 mobile → Conflicting</button>
<button class=ex data-expect='Conflicting' data-q='O prazo do Leve Leite não é 75 dias'>2 · Negation → not copied</button>
<button class=ex data-expect='Supported' data-q='O prazo máximo do Leve Leite é 75 dias'>3 · Supported claim</button>
<button class=ex data-expect='Inconclusive' data-q='Idosos têm 50% de desconto no IPTU municipal'>4 · In scope, no evidence</button>
<button class=ex data-expect='Out of scope' data-q='The mayor will give free cars to everyone'>5 · Out of scope</button>
<button class=ex data-expect='Inconclusive' data-q='https://example.invalid/broken-page'>6 · Broken URL = reference only</button>
</div>
<div id=result aria-live=polite style='margin-top:18px'></div>
</section>
<style>.ex{font-size:16px;padding:10px 14px;margin:4px;border-radius:999px;background:#1e2c31;color:#e8f6fa;border:1px solid #00cfff;cursor:pointer}.big{font-size:24px;font-weight:800}.match{border:2px solid #00cfff;border-radius:12px;padding:18px;margin:12px 0}.why{background:#0a1418;border-radius:10px;padding:14px;font-size:16px}</style>
<script src='analyzer.js'></script>
<script>
let DATA=null;
async function load(){if(!DATA){const r=await fetch('records.json');DATA=(await r.json()).records;}return DATA;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
async function check(q,expect){
 const recs=await load();const box=document.getElementById('result');
 const res=TrustLensAnalyzer.analyze(q,recs);
 const color=res.state==='Supported'?'#3ddc97':res.state==='Conflicting'?'#ffb347':'#c9d8dd';
 let h=`<div class=match><p class=big style='color:${color}'>${esc(res.state)}</p><p style='font-size:19px'>${esc(res.reason)}</p>`;
 if(expect)h+=`<p><small>Acceptance test expected: <strong>${esc(expect)}</strong> · got: <strong>${esc(res.state)}</strong> · ${expect===res.state?'PASS':'FAIL'}</small></p>`;
 h+=`<div class=why><strong>Why this result</strong><br>Method: ${esc(res.method)}<br>Extraction: numbers [${res.extraction.numbers.join(', ')||'none'}] · polarity ${res.extraction.polarity}${res.extraction.negationTerms.length?' (negation: '+res.extraction.negationTerms.join(', ')+')':''} · conditions [${res.extraction.conditions.join(', ')||'none'}] · URL fetched: no</div>`;
 h+=res.matches.map(m=>`<div class=match><p class=big>${esc(m.id)} · record state: ${esc(m.recordState)}</p><p style='font-size:20px'><strong>${esc(m.claim)}</strong></p><p>Proposition: ${esc(m.proposition?m.proposition.subject+' — '+m.proposition.predicate+' — '+m.proposition.object:'')}</p><blockquote style='font-size:19px'>“${esc(m.source.exact_excerpt_pt)}”</blockquote><p>${esc(m.justification)}</p><div class=why><strong>Compatibility</strong>: verdict ${esc(m.why.verdict)} · score ${m.why.score} (threshold ${m.why.threshold}) · matched [${m.why.matchedTerms.join(', ')}] · required groups ${m.why.requiredGroupsSatisfied} · entities [${m.why.entitiesMatched.join(', ')||'none'}] · numbers claim [${m.why.claimNumbers.join(', ')||'none'}] vs record [${m.why.recordNumbers.join(', ')||'none'}] · polarity claim ${m.why.polarity.claim} vs proposition ${m.why.polarity.proposition} (${m.why.polarity.match?'match':'OPPOSITE'})${m.why.blocks.length?' · BLOCKED: '+esc(m.why.blocks.join('; ')):''}</div><p style='font-size:18px'><a href='records/${m.id}'>Record page</a> · <a href='${m.source.url}' target=_blank rel=noopener>Primary official source ↗</a> · consulted ${m.consulted_on}</p></div>`).join('');
 h+='</div>';box.innerHTML=h;
}
document.getElementById('go').onclick=()=>check(document.getElementById('q').value);
document.querySelectorAll('.ex').forEach(b=>b.onclick=()=>{document.getElementById('q').value=b.dataset.q;check(b.dataset.q,b.dataset.expect);});
</script>

"""

index=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TrustLens — Evidence Layer for City Information</title><meta name="description" content="Public versioned records connecting São Paulo municipal service claims to their primary official source."><style>{css}</style></head><body>
<p class="tag">TrustLens · São Paulo pilot · v1 · {D}</p><h1>Trust must be verifiable.</h1>
<p>AI answers fluently, but a claim is not evidence. TrustLens is the evidence layer for city information: public, versioned records connecting each municipal-service claim to its primary official source — exact excerpt, state, justification, consultation date, ID and version.</p>
<p><strong>{len(records)} real records</strong> · Documents &amp; requirements, Deadlines, Channels · 1 documented conflict between official pages · <a href="records.json">records.json</a></p>
<p><small>States: Supported / Conflicting / Inconclusive. We never promise absolute truth; we show provenance and evidence. Pre-revenue pilot by Success Makers. Existing engine: <a href="https://checker.camillodantas.com">checker.camillodantas.com</a></small></p>
{ANALYZER}
<h2>Verified records</h2>
{cards}
<footer><small>TrustLens — Success Makers, São Paulo, Brazil. Sources: Prefeitura de São Paulo, Portal SP156.</small></footer></body></html>'''
open(BASE+"/index.html","w").write(index)
import shutil; shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)),"analyzer.js"),BASE+"/analyzer.js")
print(len(records),"records")
