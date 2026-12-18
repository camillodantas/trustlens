const A=require(process.env.HOME+'/workspace/trustlens-pilot/analyzer.js');
const J=require(process.env.HOME+'/workspace/trustlens-pilot/site/records.json');const recs=J.records;
const cases=[
 ['0800-011-0156 funciona de celular fora de São Paulo?','Conflicting'],
 ['O prazo do Leve Leite não é 75 dias','Conflicting'],
 ['O prazo máximo do Leve Leite é 75 dias','Supported'],
 ['Idosos têm 50% de desconto no IPTU municipal','Inconclusive'],
 ['The mayor will give free cars to everyone','Out of scope'],
 ['https://example.invalid/broken-page','Inconclusive'],
 ['0800-011-0156 não funciona de celular fora de São Paulo','Conflicting'],
 ['Leve Leite deadline is 30 days','Inconclusive'],
 ['Quais documentos para muda de árvore grátis?','Supported'],
 ['certidão ambiental prazo 30 dias úteis após pagamento','Supported'],
];
let fail=0;
for(const [q,exp] of cases){const r=A.analyze(q,recs);const ok=r.state===exp;if(!ok)fail++;console.log((ok?'PASS':'FAIL'),exp,'->',r.state,'|',q,'|',r.reason.slice(0,90));}
const extra=[['us','Just six inches of moving flood water can knock you down','Supported'],['us','You can apply for a new adult passport online','Conflicting'],['jp','新宿区では、燃やすごみの収集は週2回です','Supported'],['jp','新宿区では、燃やすごみの収集は週2回されません','Conflicting']];
for(const[b,q,exp]of extra){const r=A.analyze(q,J.bases[b]);const ok=r.state===exp;if(!ok)fail++;console.log((ok?'PASS':'FAIL'),b,exp,'->',r.state,'|',q);}
console.log(fail?fail+' FAILURES':'ALL PASS');process.exit(fail?1:0);
// bases US/JP (appended 2026-12-18)
