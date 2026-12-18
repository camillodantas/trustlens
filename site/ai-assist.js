// TrustLens on-device AI assistant layer — assistive only, NO verdict.
// Helps extract the claim from long text, detect language, semantically rank
// records (TF-IDF cosine), explain evidence in plain words and gloss key terms
// EN/PT/JA. The verdict stays deterministic over official sources.
// Uses the browser's built-in AI (LanguageModel / Translator) when available —
// free, no key, on-device — and falls back to the light local layer below.
(function (root) {
  "use strict";
  function norm(t){return String(t||"").normalize("NFKC").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  var PT_WORDS=" nao que para com uma dos das pelo pela prazo documento servico prefeitura cidade telefone dias gratis escola crianca informacao certidao leite muda inscricao atendimento ";
  var EN_WORDS=" the is are does can you for with and deadline document service city phone days free school child information certificate milk passport flood hurricane retirement ";
  function detectLang(text){
    var s=String(text||"");
    var ja=(s.match(/[\u3040-\u30ff\u3400-\u9fff]/g)||[]).length;
    if(ja>=3 && ja>=s.replace(/\s/g,"").length*0.15) return "ja";
    var n=" "+norm(s).replace(/[^a-z ]/g," ")+" ";
    var pt=0,en=0;
    PT_WORDS.split(" ").forEach(function(w){if(w&&n.indexOf(" "+w+" ")>-1)pt++;});
    EN_WORDS.split(" ").forEach(function(w){if(w&&n.indexOf(" "+w+" ")>-1)en++;});
    if(/[ãõçáéíóúâêô]/.test(s.toLowerCase())) pt+=2;
    return pt>en?"pt":"en";
  }
  var SIGNAL=/\d|nao|nunca|sem |not |never|cannot|prazo|deadline|documento|document|telefone|phone|gratis|free|obrigatorio|required|proibid|forbidden|されません|ではない|期限|必要|無料|電話|書類/i;
  function sentences(text){
    return String(text||"").replace(/\s+/g," ")
      .split(/(?<=[.!?。！？])\s+|\n+/)
      .map(function(s){return s.trim();})
      .filter(function(s){return s.length>=8;});
  }
  function extractClaim(text){
    var raw=String(text||"").trim();
    var ss=sentences(raw);
    if(ss.length<=1) return {claim:raw,extracted:false,sentences:ss.length,lang:detectLang(raw)};
    var best=null,bestScore=-1;
    ss.forEach(function(s,i){
      var score=0;
      if(/\d/.test(s))score+=3;
      if(SIGNAL.test(norm(s))||SIGNAL.test(s))score+=2;
      if(s.length>=30&&s.length<=220)score+=2;
      if(/\?/.test(s))score+=1;
      if(i===0)score+=0.5;
      if(score>bestScore){bestScore=score;best=s;}
    });
    return {claim:best||raw,extracted:!!best&&best!==raw,sentences:ss.length,lang:detectLang(raw)};
  }
  function features(t){
    var s=norm(t),out={};
    s.replace(/[^a-z0-9 ]/g," ").split(/\s+/).forEach(function(w){if(w.length>2)out[w]=(out[w]||0)+1;});
    (s.match(/[\u3040-\u30ff\u3400-\u9fff]+/g)||[]).forEach(function(run){
      out[run]=(out[run]||0)+1;
      for(var i=0;i+1<run.length;i++){var b=run.slice(i,i+2);out[b]=(out[b]||0)+1;}
    });
    var flat=s.replace(/[^a-z0-9]/g,"");
    for(var j=0;j+2<flat.length;j++){var g=flat.slice(j,j+3);out["#"+g]=(out["#"+g]||0)+0.5;}
    return out;
  }
  function semanticSearch(query,records,k){
    k=k||3;
    var docs=records.map(function(r){
      return features([r.claim,r.service,r.category,(r.schema&&r.schema.variants||[]).join(" ")].join(" "));
    });
    var df={};
    docs.forEach(function(d){Object.keys(d).forEach(function(t){df[t]=(df[t]||0)+1;});});
    var N=records.length;
    function vec(f){var v={},len=0;Object.keys(f).forEach(function(t){var w=f[t]*Math.log(1+N/(df[t]||1));v[t]=w;len+=w*w;});return{v:v,len:Math.sqrt(len)||1};}
    var q=vec(features(query));
    return records.map(function(r,i){
      var d=vec(docs[i]),dot=0;
      Object.keys(q.v).forEach(function(t){if(d.v[t])dot+=q.v[t]*d.v[t];});
      return {id:r.id,score:Math.round(1000*dot/(q.len*d.len))/1000,record:r};
    }).filter(function(x){return x.score>0.05;})
      .sort(function(a,b){return b.score-a.score;}).slice(0,k);
  }
  // Domain glossary EN/PT/JA — honest term-level help, not full translation.
  var GLOSSARY=[
    ["deadline","prazo","期限"],["document","documento","書類"],["free","grátis","無料"],
    ["phone","telefone","電話"],["city hall","prefeitura","市役所"],["school","escola","学校"],
    ["child","criança","子ども"],["certificate","certidão","証明書"],["information","informação","情報"],
    ["flood","enchente","洪水"],["hurricane","furacão","ハリケーン"],["passport","passaporte","パスポート"],
    ["retirement","aposentadoria","年金"],["garbage","lixo","ごみ"],["disaster","desastre","防災"],
    ["official source","fonte oficial","公式情報源"],["required","obrigatório","必要"],
    ["seedling","muda de árvore","苗木"],["milk","leite","牛乳"],["address","endereço","住所"],
    ["online","pela internet","オンライン"],["in person","presencialmente","窓口で"]
  ];
  var LANG_IDX={en:0,pt:1,ja:2};
  function glossTerms(text,toLang){
    var n=norm(text),ti=LANG_IDX[toLang],out=[];
    GLOSSARY.forEach(function(row){
      var hit=row.some(function(term){return n.indexOf(norm(term))>-1;});
      if(hit)out.push({en:row[0],pt:row[1],ja:row[2],target:row[ti]});
    });
    return out.slice(0,6);
  }
  function explainPlain(state,match,lang){
    var pub=match&&match.source?match.source.publisher:null;
    var M={
      en:{Supported:"In plain words: an official source"+(pub?" ("+pub+")":"")+" says the same thing. Open it below and compare the exact words and date.",
          Conflicting:"In plain words: official pages disagree, or your claim says the opposite of the official page. We show the evidence instead of picking a side.",
          Inconclusive:"In plain words: we found no reviewed official record that answers this. Unknown is not false — try adding the service name, deadline or phone number.",
          "Out of scope":"In plain words: this topic is outside the current pilot base, so we abstain instead of guessing."},
      pt:{Supported:"Em palavras simples: uma fonte oficial"+(pub?" ("+pub+")":"")+" diz a mesma coisa. Abra abaixo e compare as palavras exatas e a data.",
          Conflicting:"Em palavras simples: páginas oficiais divergem, ou sua afirmação diz o contrário da página oficial. Mostramos a evidência em vez de escolher um lado.",
          Inconclusive:"Em palavras simples: não achamos registro oficial revisado que responda a isso. Desconhecido não é falso — tente citar o serviço, o prazo ou o telefone.",
          "Out of scope":"Em palavras simples: esse tema está fora da base atual do piloto, então a gente se abstém em vez de chutar."},
      ja:{Supported:"簡単に言うと：公式情報源"+(pub?"（"+pub+"）":"")+"が同じ内容を述べています。下のリンクを開き、正確な文言と日付を比べてください。",
          Conflicting:"簡単に言うと：公式ページ同士で内容が違うか、入力内容が公式ページと反対です。どちらか一方に決めつけず、根拠を表示します。",
          Inconclusive:"簡単に言うと：これに答える確認済みの公式記録が見つかりませんでした。分からないことは嘘ではありません。サービス名・期限・電話番号を加えてみてください。",
          "Out of scope":"簡単に言うと：この話題は現在のパイロットの範囲外のため、推測せずに判断を保留します。"}
    };
    return (M[lang]||M.en)[state]||"";
  }
  // Browser built-in AI (Chrome Gemini Nano / Translator) — optional, on-device.
  function browserAI(){
    var hasLM=typeof root.LanguageModel!=="undefined"||!!(root.ai&&root.ai.languageModel);
    var hasTr=typeof root.Translator!=="undefined";
    return {languageModel:hasLM,translator:hasTr,any:hasLM||hasTr};
  }
  function withTimeout(p,ms){return Promise.race([p,new Promise(function(_,rej){setTimeout(function(){rej(new Error("timeout"));},ms);})]);}
  function translateClaim(text,from,to){
    if(typeof root.Translator==="undefined"||from===to)return Promise.resolve(null);
    return withTimeout(root.Translator.create({sourceLanguage:from,targetLanguage:to})
      .then(function(tr){return tr.translate(text);}),8000).catch(function(){return null;});
  }
  function extractWithModel(text){
    var LM=root.LanguageModel||(root.ai&&root.ai.languageModel);
    if(!LM||!LM.create)return Promise.resolve(null);
    return withTimeout(LM.create().then(function(session){
      return session.prompt("Extract the single main factual claim from this text. Reply with only the claim, in its original language. Do not judge whether it is true.\n\n"+text.slice(0,2000));
    }),12000).then(function(out){
      var s=String(out||"").trim();
      return s.length>=8&&s.length<=400?s:null;
    }).catch(function(){return null;});
  }
  var api={detectLang:detectLang,extractClaim:extractClaim,semanticSearch:semanticSearch,
    glossTerms:glossTerms,explainPlain:explainPlain,browserAI:browserAI,
    translateClaim:translateClaim,extractWithModel:extractWithModel};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.TrustLensAI=api;
})(typeof window!=="undefined"?window:globalThis);
