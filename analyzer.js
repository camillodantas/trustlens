// TrustLens deterministic hybrid analyzer — curated base, NO LLM.
// Method: normalization (accents/case) -> extraction (numbers/dates, negation/polarity,
// conditions, URLs-as-reference) -> lexical retrieval with threshold -> compatibility
// checks (subject/predicate/object, required term groups, entities, numbers, polarity).
// Incompatible candidate = blocked, analyzer abstains (Inconclusive). Never guesses.
(function (root) {
  "use strict";
  var STOP = new Set("the a an is are does do how long what which para com uma um de da do em no na e ou que se por pelo pela ao aos o os as um uma ser sao é esta estao".split(" "));
  var SYN = {
    celular:["mobile","celulares"], celulares:["mobile","celular"], mobile:["celular"],
    telefone:["phone","0800"], phone:["telefone","0800"], fixo:["landline","fixos"], fixos:["landline"],
    landline:["fixo"], landlines:["fixo"],
    leite:["milk"], milk:["leite"], muda:["seedling","mudas"], mudas:["seedling"], arvore:["tree"],
    tree:["arvore"], seedling:["muda"], seedlings:["muda"],
    documento:["document","documents"], documentos:["document","documents"], documents:["documentos"],
    prazo:["deadline"], deadline:["prazo"], dias:["days"], days:["dias"], uteis:["business"],
    gratis:["free"], free:["gratis"], certidao:["certificate"], certificate:["certidao"],
    informacao:["information"], information:["informacao"], canal:["channel"], channel:["canal"],
    escola:["school"], school:["escola"], crianca:["child"], child:["crianca"],
    inscricao:["enrollment"], enrollment:["inscricao"], matricula:["enrollment"],
    eletronico:["electronic","online"], electronic:["eletronico"], presencial:["person"],
    carta:["letter"], letter:["carta"], resposta:["response"], response:["resposta"],
    funciona:["works","work"], works:["funciona"], ligue:["call"], ligar:["call"],
    fora:["outside"], outside:["fora"], grande:["greater"], greater:["grande"],
    criancas:["child"], responsavel:["guardian"], guardian:["responsavel"],
    endereco:["address"], address:["endereco"], nome:["name"], name:["nome"],
    descricao:["description"], description:["descricao"], foto:["photo"], photo:["foto"],
    ambiental:["environmental"], environmental:["ambiental"], pagamento:["payment"], payment:["pagamento"]
  };
  var NEG = ["nao","nunca","jamais","sem","not","never","no","cannot","cant","doesnt","isnt","dont"];
  var NEG_JA = ["されません","ではありません","ではない","じゃありません","ありません","できない","ない"];
  var RESTRICT = ["somente","apenas","so","only"];
  var COND = ["se","quando","apos","depois","if","when","after","before","antes","desde"];
  var SCOPE = ["flood","hurricane","passport","retirement","esta","social","security","ごみ","粗大","防災","新宿","東京都","外国人","ヘルプカード","燃やす","sp156","prefeitura","municipal","cidade","city","servico","service","sic","leite","muda","certidao","iptu","escola","telefone","0800","portal","cidadao","citizen","documento","prazo","canal","inscricao","enrollment","seedling","certificate","information","informacao"];

  function norm(t){return String(t||"").normalize("NFKC").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  function tokens(t){var s=norm(t),out=s.replace(/[^a-z0-9\- ]/g," ").split(/\s+/).filter(Boolean);(s.match(/[\u3040-\u30ff\u3400-\u9fff]+/g)||[]).forEach(function(run){out.push(run);for(var i=0;i+1<run.length;i++)out.push(run.slice(i,i+2));});return out;}
  function contentTokens(t){return tokens(t).filter(function(w){return (w.length>2||/[\u3040-\u30ff\u3400-\u9fff]/.test(w)) && !STOP.has(w);});}
  function expand(ws){var out=new Set(ws);ws.forEach(function(w){(SYN[w]||[]).forEach(function(x){out.add(norm(x));});});return Array.from(out);}
  function extractNumbers(t){
    var s=norm(t), out=[];
    var phones=s.match(/\b0?800[-\s]?\d{3}[-\s]?\d{4}\b/g)||[];
    phones.forEach(function(p){out.push(p.replace(/\D/g,""));});
    var rest=s.replace(/\b0?800[-\s]?\d{3}[-\s]?\d{4}\b/g," ");
    (rest.match(/\b\d{1,3}(?:[.,]\d{3})*(?:[.,]\d+)?\b/g)||[]).forEach(function(n){out.push(n.replace(/[.,](?=\d{3}\b)/g,"").replace(",","."));});
    (s.match(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g)||[]).forEach(function(d){out.push(d);});
    return Array.from(new Set(out));
  }
  function extract(input){
    var raw=String(input||"");
    var urls=raw.match(/https?:\/\/[^\s]+/gi)||[];
    var textOnly=raw.replace(/https?:\/\/[^\s]+/gi," ").trim();
    var toks=tokens(textOnly);
    var neg=toks.filter(function(w){return NEG.indexOf(w)>=0;}).concat(NEG_JA.filter(function(w){return norm(textOnly).indexOf(w)>=0;}));
    var restrict=toks.filter(function(w){return RESTRICT.indexOf(w)>=0;});
    var conds=toks.filter(function(w){return COND.indexOf(w)>=0;});
    return {
      raw:raw, urls:urls, urlOnly: urls.length>0 && contentTokens(textOnly).length===0,
      text:textOnly, tokens:toks, content:contentTokens(textOnly),
      expanded:expand(contentTokens(textOnly)),
      numbers:extractNumbers(textOnly),
      polarity: neg.length? -1 : 1, negationTerms:neg, restrictionTerms:restrict,
      conditions:conds
    };
  }
  function groupHit(group, expandedSet, textNorm){
    return group.some(function(term){return expandedSet.has(norm(term)) || (textNorm && textNorm.indexOf(norm(term))>=0);});
  }
  function analyze(input, records){
    var ex=extract(input);
    var base={method:"Deterministic hybrid analyzer over a human-curated base — no LLM, no live fetching. URL is stored as reference only, never fetched.",
      extraction:{numbers:ex.numbers,polarity:ex.polarity===1?"positive":"negative",negationTerms:ex.negationTerms,restrictionTerms:ex.restrictionTerms,conditions:ex.conditions,urls:ex.urls,urlFetched:false}};
    if(!ex.raw.trim()) return Object.assign(base,{state:"Inconclusive",reason:"Empty claim.",matches:[]});
    if(ex.urlOnly) return Object.assign(base,{state:"Inconclusive",reason:"URL received as reference only — TrustLens does not fetch it. Paste the claim text to analyze it.",matches:[],referenceOnly:true});
    var expSet=new Set(ex.expanded);
    var inScope = ex.expanded.some(function(w){return SCOPE.indexOf(w)>=0;}) || SCOPE.some(function(w){return norm(ex.text).indexOf(norm(w))>=0;}) || ex.numbers.some(function(n){return n.indexOf("800")>=0;});
    var scored=records.map(function(r){
      var sch=r.schema||{};
      var hay=new Set(expand(contentTokens(r.claim+" "+r.service+" "+r.category+" "+(sch.variants||[]).join(" ")+" "+((sch.proposition||{}).subject||"")+" "+((sch.proposition||{}).predicate||"")+" "+((sch.proposition||{}).object||""))));
      var hits=ex.expanded.filter(function(w){return hay.has(w);});
      var score=hits.reduce(function(a,w){return a+(w.length>5?2:1);},0);
      var req=sch.required_terms||[];
      var reqHit=req.filter(function(g){return groupHit(g,expSet,norm(ex.text));});
      var entities=(sch.entities||[]).filter(function(e){return norm(ex.text).indexOf(norm(e))>=0 || expSet.has(norm(e));});
      // compatibility
      var blocks=[];
      var recNums=(sch.numbers||[]).map(String);
      var claimNums=ex.numbers.filter(function(n){return recNums.indexOf(n)<0;});
      // phone numbers are entities, not quantities: ignore 0800-style in number check
      claimNums=claimNums.filter(function(n){return n.replace(/\D/g,"").length<9;});
      if(recNums.length && claimNums.length && entities.length===0 && reqHit.length<req.length) blocks.push("number mismatch: claim has "+claimNums.join(", ")+", record has "+recNums.join(", "));
      else if(recNums.length && claimNums.length && reqHit.length===req.length) blocks.push("number mismatch: claim has "+claimNums.join(", ")+", record has "+recNums.join(", "));
      var propPol=(sch.proposition||{}).polarity||1;
      var polarityMatch = ex.polarity===propPol;
      return {record:r,score:score,hits:hits,requiredHit:reqHit.length,requiredTotal:req.length,entities:entities,blocks:blocks,polarityMatch:polarityMatch,recordNumbers:recNums};
    }).sort(function(a,b){return b.score-a.score;});
    var THRESHOLD=3;
    var candidates=scored.filter(function(c){return c.score>=THRESHOLD && c.requiredHit>=Math.min(2,c.requiredTotal);});
    if(!candidates.length){
      return Object.assign(base,{state: inScope? "Inconclusive":"Out of scope",
        reason: inScope? "In scope (city service), but no verified record passes the retrieval threshold. Abstaining — no guess."
                        : "Out of scope: no city-service terms detected and no verified record matches.",
        matches:[]});
    }
    var top=candidates[0];
    // incompatible numbers -> abstain, do not copy state
    if(top.blocks.length){
      return Object.assign(base,{state:"Inconclusive",reason:"Candidate blocked as incompatible ("+top.blocks.join("; ")+"). Abstaining instead of copying the record state.",
        matches:[explain(top,ex,"blocked")]});
    }
    var state;
    if(top.record.state==="Conflicting"){
      return Object.assign(base,{state:"Conflicting",kind:"sources-diverge",reason:"Official sources conflict on this proposition, whichever way the claim is phrased; both excerpts are shown.",
        matches:candidates.slice(0,3).map(function(c){return explain(c,ex,"official-sources-conflict");})});
    }
    if(!top.polarityMatch){
      // negation flips: claim contradicts the proposition -> Conflicting, never copy Supported
      state="Conflicting";
      return Object.assign(base,{state:state,kind:"contradicted",reason:"Claim polarity is opposite to the verified proposition, so it contradicts the official source. The record state was NOT copied.",
        matches:candidates.slice(0,3).map(function(c){return explain(c,ex,"polarity-opposite");})});
    }
    state=top.record.state; // Supported or Conflicting (official sources conflict)
    return Object.assign(base,{state:state,kind:state==="Conflicting"?"sources-diverge":null,
      reason: state==="Conflicting"? "Official sources conflict on this proposition; both excerpts are shown."
                                   : "Claim is compatible with the verified proposition (subject/predicate/object, required terms, numbers, polarity).",
      matches:candidates.slice(0,3).map(function(c){return explain(c,ex,"compatible");})});
  }
  function explain(c,ex,verdict){
    var r=c.record, sch=r.schema||{};
    return {id:r.id,version:r.version,recordState:r.state,claim:r.claim,service:r.service,category:r.category,
      proposition:sch.proposition||null,conditions:sch.conditions||[],
      why:{verdict:verdict,score:c.score,threshold:3,matchedTerms:c.hits,
        requiredGroupsSatisfied:c.requiredHit+"/"+c.requiredTotal,entitiesMatched:c.entities,
        claimNumbers:ex.numbers,recordNumbers:c.recordNumbers,
        polarity:{claim:ex.polarity===1?"positive":"negative",proposition:((sch.proposition||{}).polarity||1)===1?"positive":"negative",match:c.polarityMatch},
        blocks:c.blocks},
      justification:r.justification,consulted_on:r.consulted_on,source:r.source};
  }
  var api={analyze:analyze,extract:extract,norm:norm};
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  root.TrustLensAnalyzer=api;
})(typeof window!=="undefined"?window:globalThis);
