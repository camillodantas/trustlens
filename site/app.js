(function(){
"use strict";
var L=window.TL_LANG||"en", BASE=window.TL_BASE||"";
var T={
en:{states:{Supported:["✓","Supported","The official source confirms this."],Conflicting:["⚠","Conflicting","Official sources disagree with each other."],Inconclusive:["?","Inconclusive","We could not confirm this yet."],"Out of scope":["◎","Out of scope","This is outside the pilot."]},
evidence:"Evidence",source:"Open the official source ↗",record:"See full record",why:"Technical details",consulted:"Checked on",empty:"Paste a claim first, or tap an example.",noEvidence:"What we found",noEvidenceText:"No reviewed official record answers this claim. That does not mean it is false. Try naming the public service, deadline, document, or phone number.",claimLabel:"Verified wording",checking:"Checking official records…",histEmpty:"Nothing here yet. Your checks will appear here, saved only on this device.",histEmptyTitle:"No checks yet",copied:"Result copied",tryExample:"Try an example",seeRecords:"See verified records",detailCat:"Category",detailSvc:"Service",detailDate:"Consulted on",detailVer:"Version",detailId:"Record",shareTitle:"TrustLens check",shareRecord:"Record",shareSource:"Official source",shareApp:"Check it yourself",aiTitle:"✦ AI assistant — Groq + on-device",aiGroq:"Groq AI (server-side key, assistive only)",aiFallback:"Local assistant (on-device fallback)",aiFallbackNote:"Groq did not answer (offline, limit or unavailable), so extraction, search and explanation above ran only with the light on-device layer.",contradicted:["⚠","Contradicted","Contradicted by the official source."],aiNote:"AI only helps extract, translate terms, find related records and explain. The verdict above is deterministic, from official sources — AI never judges truth.",aiExtracted:"Main claim extracted from your text",aiLang:"Detected language",aiRelated:"Related official records (semantic search)",aiGloss:"Key terms",aiPlain:"Plain-language explanation",aiModel:"Browser built-in AI available on this device",aiLocal:"Assistive step may use Groq (server-side key) to extract/translate/explain; history and drafts stay on this device",pasteFail:"Clipboard unavailable — long-press the field and tap Paste.",copyFail:"Copy failed — select the preview text manually.",loadFail:"Could not load the official records. Check your connection and try again.",retry:"Try again",installHelp:"Use your browser menu: Share / ⋮ → Add to Home Screen.",replay:"Replay introduction",today:"Today",yesterday:"Yesterday",recCount:function(n){return n===1?"1 record":n+" records";},recNone:"No records match. Try another word or clear the filter.",
reasonMap:[[/Official sources conflict/,"Two official pages say different things. We show both — we don't pick a winner."],
[/polarity is opposite/,"Your claim says the opposite of what the official source states."],
[/compatible with the verified proposition/,"Your claim matches the verified record, checked against the primary official source."],
[/no verified record passes/,"No verified record matches this claim. That does not mean it is false — we abstain instead of guessing."],
[/Out of scope/,"This is outside the U.S. pilot base for English. Change the language above to check against another country's official base; the product checks against official bodies in general."],
[/URL received as reference/,"A link alone can't be checked — we never fetch it. Paste the claim text itself."],
[/blocked as incompatible/,"A similar record exists, but a detail (like the number) doesn't match. We abstain instead of copying its state."]]},
ja:{states:{Supported:["✓","裏付けあり","公式情報源がこの内容を裏付けています。"],Conflicting:["⚠","公式情報が食い違う","公的機関同士で内容が異なります。"],Inconclusive:["?","証拠不足","まだ確認できませんでした。"],"Out of scope":["◎","対象外","このパイロットの範囲外です。"]},
evidence:"根拠（公式文）",source:"公式情報源を開く ↗",record:"記録の全文を見る",why:"技術的な詳細",consulted:"確認日",empty:"まず情報を貼り付けるか、例をタップしてください。",noEvidence:"分かったこと",noEvidenceText:"この情報に答える、確認済みの公式記録がありません。情報が嘘だという意味ではありません。行政サービスの名前、期限、書類、電話番号を含めてみてください。",claimLabel:"確認済みの内容",checking:"公式記録と照合中…",histEmpty:"まだ何もありません。確認した内容がここに表示され、この端末にのみ保存されます。",histEmptyTitle:"確認履歴はまだありません",copied:"結果をコピーしました",tryExample:"例を試す",seeRecords:"確認済みの記録を見る",detailCat:"カテゴリ",detailSvc:"サービス",detailDate:"確認日",detailVer:"バージョン",detailId:"記録",shareTitle:"TrustLensの確認結果",shareRecord:"記録",shareSource:"公式情報源",shareApp:"自分で確認する",aiTitle:"✦ AIアシスタント（Groq＋端末内）",aiGroq:"Groq AI（キーはサーバー側、補助のみ）",aiFallback:"ローカルアシスタント（端末内フォールバック）",aiFallbackNote:"Groqが応答しなかったため（オフライン・上限・利用不可）、上の抽出・検索・説明は軽量な端末内レイヤーだけで行いました。",contradicted:["⚠","公式情報と矛盾","公式情報源と矛盾しています。"],aiNote:"AIは抽出・用語の翻訳・関連記録の検索・説明だけを助けます。上の判定は公式情報源に基づく決定的なもので、AIが真偽を判定することはありません。",aiExtracted:"入力文から抽出した主な主張",aiLang:"検出した言語",aiRelated:"関連する公式記録（意味検索）",aiGloss:"重要な用語",aiPlain:"分かりやすい説明",aiModel:"この端末ではブラウザ内蔵AIが使えます",aiLocal:"補助ステップでは抽出・翻訳・説明にGroq（キーはサーバー側）を使う場合があります。履歴と下書きはこの端末にのみ保存",pasteFail:"クリップボードを使えません。入力欄を長押しして「貼り付け」を選んでください。",copyFail:"コピーできませんでした。プレビューの文字を手動で選択してください。",loadFail:"公式記録を読み込めませんでした。接続を確認して再試行してください。",retry:"再試行",installHelp:"ブラウザのメニューから「共有／⋮ → ホーム画面に追加」を選んでください。",replay:"紹介をもう一度見る",today:"今日",yesterday:"昨日",recCount:function(n){return n+"件の記録";},recNone:"一致する記録がありません。別の言葉を試すか、絞り込みを解除してください。",
reasonMap:[[/Official sources conflict/,"2つの公式ページで内容が異なります。両方を表示し、勝手に決めつけません。"],
[/polarity is opposite/,"入力内容は、公式情報源の記述と反対のことを言っています。"],
[/compatible with the verified proposition/,"入力内容は、公式情報源で確認済みの記録と一致します。"],
[/no verified record passes/,"確認済みの記録に一致するものがありません。情報が嘘だという意味ではなく、推測せずに判断を保留します。"],
[/Out of scope/,"日本語の日本パイロット基盤の範囲外です。上の言語を切り替えると他国の公式基盤で確認できます。TrustLensは公的機関全般の公式情報との照合を目指します。"],
[/URL received as reference/,"基盤は言語に連動します。リンクだけでは確認できません。リンク先は取得しません。情報の文章そのものを貼り付けてください。"],
[/blocked as incompatible/,"似た記録はありますが、数字などの詳細が一致しません。結果をそのまま当てはめず、判断を保留します。"]]},
pt:{states:{Supported:["✓","Sustentada","A fonte oficial confirma isso."],Conflicting:["⚠","Conflitante","As fontes oficiais divergem entre si."],Inconclusive:["?","Inconclusiva","Ainda não conseguimos confirmar isso."],"Out of scope":["◎","Fora de escopo","Isso está fora do piloto."]},
evidence:"Evidência",source:"Abrir a fonte oficial ↗",record:"Ver registro completo",why:"Detalhes técnicos",consulted:"Conferido em",empty:"Cole uma informação primeiro, ou toque num exemplo.",noEvidence:"O que encontramos",noEvidenceText:"Nenhum registro oficial revisado responde a essa informação. Isso não quer dizer que ela é falsa. Tente citar o serviço público, prazo, documento ou telefone.",claimLabel:"Texto verificado",checking:"Conferindo os registros oficiais…",histEmpty:"Nada por aqui ainda. Suas verificações aparecem aqui, salvas só neste aparelho.",histEmptyTitle:"Nenhuma verificação ainda",copied:"Resultado copiado",tryExample:"Testar um exemplo",seeRecords:"Ver registros verificados",detailCat:"Categoria",detailSvc:"Serviço",detailDate:"Consultado em",detailVer:"Versão",detailId:"Registro",shareTitle:"Verificação TrustLens",shareRecord:"Registro",shareSource:"Fonte oficial",shareApp:"Confira você mesmo",aiTitle:"✦ Assistente de IA — Groq + aparelho",aiGroq:"IA Groq (chave no servidor, só assistiva)",aiFallback:"Assistente local (fallback no aparelho)",aiFallbackNote:"A Groq não respondeu (offline, limite ou indisponível), então extração, busca e explicação acima rodaram só com a camada leve no aparelho.",contradicted:["⚠","Contradito","Contradito pela fonte oficial."],aiNote:"A IA só ajuda a extrair, traduzir termos, achar registros relacionados e explicar. O veredito acima é determinístico, de fontes oficiais — IA nunca julga a verdade.",aiExtracted:"Afirmação principal extraída do seu texto",aiLang:"Idioma detectado",aiRelated:"Registros oficiais relacionados (busca semântica)",aiGloss:"Termos-chave",aiPlain:"Explicação em palavras simples",aiModel:"IA embutida do navegador disponível neste aparelho",aiLocal:"A etapa assistiva pode usar a Groq (chave no servidor) para extrair/traduzir/explicar; histórico e rascunho ficam neste aparelho",pasteFail:"Área de transferência indisponível — pressione e segure o campo e toque em Colar.",copyFail:"Não foi possível copiar — selecione o texto da prévia manualmente.",loadFail:"Não foi possível carregar os registros oficiais. Confira a conexão e tente de novo.",retry:"Tentar de novo",installHelp:"Use o menu do navegador: Compartilhar / ⋮ → Adicionar à tela inicial.",replay:"Rever a apresentação",today:"Hoje",yesterday:"Ontem",recCount:function(n){return n===1?"1 registro":n+" registros";},recNone:"Nenhum registro encontrado. Tente outra palavra ou limpe o filtro.",
reasonMap:[[/Official sources conflict/,"Duas páginas oficiais dizem coisas diferentes. Mostramos as duas — não escolhemos uma vencedora."],
[/polarity is opposite/,"Sua afirmação diz o contrário do que a fonte oficial afirma."],
[/compatible with the verified proposition/,"Sua afirmação bate com o registro verificado, conferido na fonte oficial primária."],
[/no verified record passes/,"Nenhum registro verificado corresponde a essa afirmação. Isso não quer dizer que ela é falsa — a gente se abstém em vez de chutar."],
[/Out of scope/,"Isso está fora da base Brasil do piloto em português. Troque o idioma acima para conferir na base oficial de outro país — o produto verifica contra órgãos oficiais em geral."],
[/URL received as reference/,"Só o link não dá para conferir — a gente nunca busca o link. Cole o texto da afirmação."],
[/blocked as incompatible/,"Existe um registro parecido, mas um detalhe (como o número) não bate. A gente se abstém em vez de copiar o resultado dele."]]}
}[L];
var PT_CLAIMS={
"TL-SP-001":"Para pedir informação pública à Prefeitura, é preciso nome completo, e-mail ou endereço, descrição clara e CPF ou outro documento válido.",
"TL-SP-002":"A resposta inicial ao pedido de informação leva até 20 dias, prorrogáveis por mais 10.",
"TL-SP-003":"O pedido de informação pode ser feito pelo e-SIC, por carta ou presencialmente.",
"TL-SP-004":"Pedir muda grátis exige documento com foto e IPTU recente ou comprovante de isenção.",
"TL-SP-005":"O prazo máximo do serviço de mudas grátis é de 30 dias.",
"TL-SP-006":"A muda grátis é pedida pela internet, no Portal SP156.",
"TL-SP-007":"Leve Leite exige documento da criança e do responsável (originais) e comprovante do endereço de entrega.",
"TL-SP-008":"O prazo máximo de inscrição no Leve Leite é de 75 dias.",
"TL-SP-009":"A criança matriculada se inscreve na escola; fila de espera com CadÚnico entra automaticamente.",
"TL-SP-010":"A certidão ambiental exige CPF/CNPJ, documento com foto e IPTU ou matrícula do imóvel.",
"TL-SP-011":"A certidão ambiental leva até 30 dias úteis após a comprovação do pagamento.",
"TL-SP-012":"A certidão ambiental é pedida pela internet, no Portal SP156.",
"TL-SP-013":"Fora da cidade de São Paulo, o 0800-011-0156 funciona só de telefone fixo da Grande São Paulo."};
var PT_SVC={"Citizen Information Service (SIC)":"Informação ao Cidadão (SIC)","Free tree seedlings":"Mudas de árvore grátis","Leve Leite milk program":"Programa Leve Leite","Environmental negative certificate":"Certidão negativa ambiental","SP156 phone channel 0800-011-0156":"Telefone SP156"};
var PT_CAT={"Documents & requirements":"Documentos","Deadlines":"Prazos","Channels":"Canais"};
var JA_CLAIMS={
"TL-SP-001":"サンパウロ市に行政情報を請求するには、氏名、メールまたは住所、明確な説明、CPF番号または有効な身分証が必要です。",
"TL-SP-002":"行政情報請求への最初の回答は最大20日で、さらに10日延長できます。",
"TL-SP-003":"行政情報請求は、e-SICシステム、手紙、または窓口で提出できます。",
"TL-SP-004":"無料の植樹用苗木の申請には、写真付き公的身分証のコピーと、最近のIPTU書類またはIPTU免除の証明が必要です。",
"TL-SP-005":"無料苗木サービスの最大期限は30日です。",
"TL-SP-006":"無料苗木は、SP156ポータルからオンラインで申請します。",
"TL-SP-007":"Leve Leiteの申込みには、子どもの身分証または出生証明書（原本）、保護者の身分証（原本）、配達先住所の証明が必要です。",
"TL-SP-008":"Leve Leite申込みの最大期限は75日です。",
"TL-SP-009":"在籍中の子どもは学校で申し込みます。サンパウロ市でCadÚnicoに登録された家庭は、待機リストへ自動的に参加します。",
"TL-SP-010":"環境証明書には、CPF/CNPJのコピー、写真付き公的身分証、IPTUまたは不動産登記簿のコピーが必要です。",
"TL-SP-011":"環境証明書は、支払い証明後、営業日で最大30日かかります。",
"TL-SP-012":"環境証明書は、SP156ポータルからオンラインで申請します。",
"TL-SP-013":"サンパウロ市外からは、0800-011-0156は大サンパウロ圏の固定電話からのみ利用できるとされています。"};
var JA_SVC={"Citizen Information Service (SIC)":"市民情報サービス（SIC）","Free tree seedlings":"無料の植樹用苗木","Leve Leite milk program":"Leve Leite（牛乳配布プログラム）","Environmental negative certificate":"環境負債なし証明書","SP156 phone channel 0800-011-0156":"SP156電話窓口 0800-011-0156"};
var JA_CAT={"Documents & requirements":"必要書類","Deadlines":"期限","Channels":"窓口・方法"};

var EN_CLAIMS={
"TL-JP-001":"In Shinjuku City, burnable garbage is collected twice a week.",
"TL-JP-002":"In Shinjuku City, burnable garbage must be put out at the collection point by 8 a.m. on collection day.",
"TL-JP-003":"In Shinjuku City, furniture with a side longer than about 30 cm is oversized garbage.",
"TL-JP-004":"Tokyo provides disaster-prevention information for foreign residents, workers and students in the metropolis.",
"TL-JP-005":"Tokyo's help card for foreigners explains what to do and how to get information in a disaster or emergency.",
"TL-JP-006":"Tokyo publishes easy-to-understand disaster-prevention videos for foreigners in multiple languages."};
var EN_SVC={"新宿区 燃やすごみ":"Shinjuku burnable garbage","新宿区 粗大ごみ":"Shinjuku oversized garbage","東京都 外国人向け防災":"Tokyo disaster info for foreigners","東京都 ヘルプカード":"Tokyo help card","東京都 防災啓発動画":"Tokyo disaster-prevention videos"};
Object.assign(PT_CLAIMS,{
"TL-US-001":"Apenas quinze centímetros (seis polegadas) de água de enchente em movimento podem derrubar uma pessoa.",
"TL-US-002":"Alerta de furacão (hurricane warning) significa condições de furacão esperadas em até 36 horas.",
"TL-US-003":"Aviso de furacão (hurricane watch) significa condições de furacão possíveis em até 48 horas.",
"TL-US-004":"Para quem nasceu em 1960 ou depois, a idade de aposentadoria integral do Social Security é 67 anos.",
"TL-US-005":"Passaporte novo de adulto nos EUA só presencialmente; não pode ser feito online.",
"TL-US-006":"Um ESTA aprovado geralmente vale por dois anos.",
"TL-JP-001":"Em Shinjuku (Tóquio), o lixo queimável é coletado duas vezes por semana.",
"TL-JP-002":"Em Shinjuku, o lixo queimável deve estar no ponto de coleta até as 8h do dia da coleta.",
"TL-JP-003":"Em Shinjuku, móvel com lado maior que cerca de 30 cm é lixo volumoso.",
"TL-JP-004":"Tóquio oferece informações de prevenção de desastres para estrangeiros que moram, trabalham ou estudam na metrópole.",
"TL-JP-005":"O cartão de ajuda de Tóquio para estrangeiros explica o que fazer e como obter informação em desastre ou emergência.",
"TL-JP-006":"Tóquio publica vídeos de prevenção de desastres fáceis de entender para estrangeiros, em vários idiomas."});
Object.assign(PT_SVC,{"Flood safety (Ready.gov)":"Segurança em enchentes (Ready.gov)","Hurricane warning (NWS)":"Alerta de furacão (NWS)","Hurricane watch (NWS)":"Aviso de furacão (NWS)","Social Security retirement (SSA)":"Aposentadoria Social Security (SSA)","New adult passport (USAGov)":"Passaporte novo de adulto (USAGov)","ESTA / Visa Waiver (USAGov)":"ESTA / Visa Waiver (USAGov)","新宿区 燃やすごみ":"Lixo queimável de Shinjuku","新宿区 粗大ごみ":"Lixo volumoso de Shinjuku","東京都 外国人向け防災":"Desastres p/ estrangeiros (Tóquio)","東京都 ヘルプカード":"Cartão de ajuda (Tóquio)","東京都 防災啓発動画":"Vídeos de prevenção (Tóquio)"});
Object.assign(JA_CLAIMS,{
"TL-US-001":"流れる洪水の水深がわずか約15cm（6インチ）でも、人を倒すことがあります。",
"TL-US-002":"ハリケーン警報（hurricane warning）は、36時間以内にハリケーンの条件が予想されることを意味します。",
"TL-US-003":"ハリケーン注意報（hurricane watch）は、48時間以内にハリケーンの条件が起こり得ることを意味します。",
"TL-US-004":"1960年以降に生まれた人の、社会保障（Social Security）の満額退職年齢は67歳です。",
"TL-US-005":"米国の成人の新規パスポートは窓口でのみ申請でき、オンラインでは申請できません。",
"TL-US-006":"承認されたESTAは通常2年間有効です。"});
Object.assign(JA_SVC,{"Flood safety (Ready.gov)":"洪水の安全（Ready.gov）","Hurricane warning (NWS)":"ハリケーン警報（NWS）","Hurricane watch (NWS)":"ハリケーン注意報（NWS）","Social Security retirement (SSA)":"社会保障の退職（SSA）","New adult passport (USAGov)":"成人の新規パスポート（USAGov）","ESTA / Visa Waiver (USAGov)":"ESTA／ビザ免除（USAGov）"});
function claimsMap(){return L==="pt"?PT_CLAIMS:(L==="ja"?JA_CLAIMS:EN_CLAIMS);}
function svcMap(){return L==="pt"?PT_SVC:(L==="ja"?JA_SVC:EN_SVC);}
function catMap(){return L==="pt"?PT_CAT:(L==="ja"?JA_CAT:{});}
var DATA=null;
/* Official-source base is AUTOMATIC by language (Camillo, 2026-12-18):
   PT -> Brazil, EN -> United States, JA -> Japan. No manual selector;
   legacy ?base= and localStorage.tlBase are ignored and cleaned up. */
var BASE_KEYS=["br","us","jp"];
var BASEKEY=L==="pt"?"br":(L==="ja"?"jp":"us");
try{localStorage.removeItem("tlBase");var _u=new URL(location.href);if(_u.searchParams.has("base")){_u.searchParams.delete("base");history.replaceState(history.state,"",_u);}}catch(e){}
var BASE_LABEL={br:"🇧🇷 BR",us:"🇺🇸 US",jp:"🇯🇵 JP"};
var SCOPE_TEXT={
en:{br:"<strong>Brazil base:</strong> 13 real records from São Paulo city services (Portal SP156). The base follows the language. A link alone is not checked.",
    us:"<strong>U.S. base:</strong> 6 real records from official .gov sources (Ready.gov, NWS, SSA, USAGov). The base follows the language. A link alone is not checked.",
    jp:"<strong>Japan base:</strong> 6 real records from Tokyo / Shinjuku official sources. The base follows the language. A link alone is not checked."},
pt:{br:"<strong>Base Brasil:</strong> 13 registros reais de serviços municipais de São Paulo (Portal SP156). A base acompanha o idioma. Um link sozinho não é conferido.",
    us:"<strong>Base EUA:</strong> 6 registros reais de fontes oficiais .gov (Ready.gov, NWS, SSA, USAGov). A base acompanha o idioma. Um link sozinho não é conferido.",
    jp:"<strong>Base Japão:</strong> 6 registros reais de fontes oficiais de Tóquio / Shinjuku. A base acompanha o idioma. Um link sozinho não é conferido."},
ja:{br:"<strong>ブラジル基盤：</strong>サンパウロ市の行政サービス（SP156ポータル）による実記録13件。基盤は言語に連動します。リンクだけでは確認できません。",
    us:"<strong>米国基盤：</strong>公式 .gov 情報源（Ready.gov、NWS、SSA、USAGov）による実記録6件。基盤は言語に連動します。リンクだけでは確認できません。",
    jp:"<strong>日本基盤：</strong>東京都・新宿区の公式情報源による実記録6件。基盤は言語に連動します。リンクだけでは確認できません。"}}[L];
var EXAMPLES={
br:["O 0800-011-0156 funciona de celular fora de São Paulo?","O prazo máximo do Leve Leite é 75 dias","Idosos têm 50% de desconto no IPTU municipal"],
us:["Just six inches of moving flood water can knock you down","For people born in 1960 or later, the full Social Security retirement age is 67","You can apply for a new adult passport online"],
jp:["新宿区では、燃やすごみの収集は週2回です","新宿区では、一辺の長さがおおむね30cmを超える家具などは粗大ごみです","新宿区では、燃やすごみの収集は週2回されません"]};
var ALL=null;
function renderExamples(){
  var wrap=document.getElementById("examples");if(!wrap)return;
  wrap.innerHTML=EXAMPLES[BASEKEY].map(function(q,i){
    return '<button class="ex" data-q="'+esc(q)+'"><span class="num">'+(i+1)+'</span><span class="q">'+esc(q)+'</span><span class="arrow" aria-hidden="true">›</span></button>';
  }).join("");
  wrap.querySelectorAll(".ex").forEach(function(b){b.addEventListener("click",function(){
    document.getElementById("q").value=b.dataset.q;try{localStorage.tlDraft=b.dataset.q;}catch(e){}
    syncClear();check(b.dataset.q);
  });});
}
function setBase(){
  var scope=document.getElementById("q-scope");if(scope)scope.innerHTML=SCOPE_TEXT[BASEKEY];
  renderExamples();
  if(ALL){DATA=ALL[BASEKEY]||[];renderRecords();}
}

function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function load(){if(ALL){DATA=ALL[BASEKEY]||[];return Promise.resolve(DATA);}return fetch(BASE+"records.json").then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(j){ALL=j.bases||{br:j.records,us:[],jp:[]};DATA=ALL[BASEKEY]||[];return DATA;}).catch(function(e){ALL=null;DATA=null;throw e;});}
function reason(r){for(var i=0;i<T.reasonMap.length;i++){if(T.reasonMap[i][0].test(r))return T.reasonMap[i][1];}return r;}
function claimOf(m){return claimsMap()[m.id]||m.claim;}
function fmtDate(d){if(!d)return "";var p=String(d).split("-");return p.length===3?(L==="pt"?p[2]+"/"+p[1]+"/"+p[0]:(L==="ja"?p[0]+"年"+(+p[1])+"月"+(+p[2])+"日":p[0]+"-"+p[1]+"-"+p[2])):d;}
var lastResult=null;
function saveHistory(q,state,kind){
  try{
    var h=JSON.parse(localStorage.tlHistory||"[]");
    h=h.filter(function(x){return x.q!==q;});
    h.unshift({q:q,state:state,kind:kind||null,ts:Date.now(),base:BASEKEY});
    localStorage.tlHistory=JSON.stringify(h.slice(0,20));
  }catch(e){}
  renderHistory();
}
function when(ts){
  var d=new Date(ts),now=new Date();
  var same=d.toDateString()===now.toDateString();
  var y=new Date(now-864e5).toDateString()===d.toDateString();
  var hm=d.toLocaleTimeString(L==="pt"?"pt-BR":(L==="ja"?"ja-JP":"en-US"),{hour:"2-digit",minute:"2-digit"});
  return same?T.today+" "+hm:(y?T.yesterday+" "+hm:d.toLocaleDateString(L==="pt"?"pt-BR":(L==="ja"?"ja-JP":"en-US"))+" "+hm);
}
function renderHistory(){
  var wrap=document.getElementById("history");if(!wrap)return;
  var h=[];try{h=JSON.parse(localStorage.tlHistory||"[]");}catch(e){}
  var clr=document.getElementById("hist-clear");if(clr)clr.hidden=!h.length;
  if(!h.length){
    wrap.innerHTML='<div class="empty"><div class="empty-ic">⌕</div><h3>'+esc(T.histEmptyTitle)+'</h3><p>'+esc(T.histEmpty)+'</p></div>';
    return;
  }
  wrap.innerHTML=h.map(function(x,i){
    var st=x.kind==="contradicted"?T.contradicted:(T.states[x.state]||["?",x.state,""]);
    var cls=x.state==="Out of scope"?"Out":x.state;
    return '<button class="hist" data-i="'+i+'" data-base="'+esc(x.base||"")+'"><span class="hist-ic '+cls+'">'+st[0]+'</span><span class="hist-main"><span class="hist-q">'+esc(x.q)+'</span><span class="hist-meta">'+esc(st[1])+(x.base?' · '+esc(BASE_LABEL[x.base]||x.base):'')+' · '+esc(when(x.ts))+'</span></span><span class="arrow" aria-hidden="true">›</span></button>';
  }).join("");
  wrap.querySelectorAll(".hist").forEach(function(b){b.addEventListener("click",function(){
    var item=h[+b.dataset.i];document.getElementById("q").value=item.q;syncClear();check(item.q);
  });});
}
function check(q){
  q=(q||"").trim();
  if(!q){
    var ta=document.getElementById("q");
    ta.classList.remove("shake");void ta.offsetWidth;ta.classList.add("shake");ta.focus();if(typeof toast==="function")toast(T.empty);
    return;
  }
  try{localStorage.tlDraft=q;}catch(e){}
  var original=q,extraction=null;
  if(window.TrustLensAI&&q.length>160){extraction=TrustLensAI.extractClaim(q);if(extraction.extracted)q=extraction.claim;}
  document.getElementById("result-claim").textContent=q;
  var box=document.getElementById("result");
  box.innerHTML='<div class="checking"><div class="scan"><span></span></div><p>'+esc(T.checking)+'</p></div>';
  show("result");var shb=document.getElementById("share");if(shb)shb.disabled=true;
  load().then(function(recs){
    var res=TrustLensAnalyzer.analyze(q,recs);
    setTimeout(function(){renderResult(q,res,original,extraction,recs);},420);
  }).catch(function(){box.innerHTML='<section class="no-evidence"><div class="empty-ic">!</div><h3>'+esc(T.loadFail)+'</h3><div class="actions"><button class="btn primary" id="retry-load">'+esc(T.retry)+'</button></div></section>';var rb=document.getElementById("retry-load");if(rb)rb.addEventListener("click",function(){check(q);});});
}
function renderResult(q,res,original,extraction,recs){
    var box=document.getElementById("result");
    var m0=res.matches[0];lastResult={q:q,state:res.state,kind:res.kind||null,base:BASEKEY,recordId:m0?m0.id:null,sourceUrl:m0?m0.source.url:null,publisher:m0?(m0.source.publisher||null):null};var shb=document.getElementById("share");if(shb)shb.disabled=false;
    saveHistory(q,res.state,res.kind);
    var st=res.kind==="contradicted"?T.contradicted:(T.states[res.state]||["?",res.state,res.state]);
    var cls=res.state==="Out of scope"?"Out":res.state;
    var h='<article class="result-card '+cls+'"><div class="result-top">'+
      '<div class="verdict-ic" aria-hidden="true">'+st[0]+'</div>'+
      '<p class="human">'+esc(st[2])+'</p>'+
      '<div class="state-line"><span>'+esc(st[1])+'</span></div>'+
      '<p class="reason">'+esc(reason(res.reason))+'</p></div>';
    if(res.matches.length){
      h+=res.matches.map(function(m){
        var publisher=m.source.publisher||"Official source";
        return '<section class="evidence"><p class="lbl">'+esc(T.evidence)+'</p>'+
          '<p class="source-name">'+esc(publisher)+'</p>'+
          '<blockquote>“'+esc(m.source.exact_excerpt||m.source.exact_excerpt_pt)+'”</blockquote>'+
          '<p class="claim"><strong>'+esc(T.claimLabel)+':</strong> '+esc(claimOf(m))+'</p>'+
          '<p class="meta">'+esc(svcMap()[m.service]||m.service)+' · '+esc(T.consulted)+' '+esc(fmtDate(m.consulted_on))+'</p>'+
          '<div class="actions"><a class="btn primary" href="'+esc(m.source.url)+'" target="_blank" rel="noopener">'+esc(T.source)+'</a>'+
          '<a class="btn ghost" href="'+BASE+'records/'+esc(m.id)+'">'+esc(T.record)+'</a></div></section>';
      }).join("");
    }else{
      h+='<section class="no-evidence"><div class="empty-ic">?</div><h3>'+esc(T.noEvidence)+'</h3><p>'+esc(T.noEvidenceText)+'</p><div class="actions"><button class="btn primary" id="ne-example">'+esc(T.tryExample)+'</button><button class="btn ghost" id="ne-records">'+esc(T.seeRecords)+'</button></div></section>';
    }
    var ex=res.extraction;
    var W=L==="pt"?{method:"Método: casamento determinístico contra registros oficiais revisados por humano. Nenhuma IA julga a verdade.",numbers:"números",polarity:"polaridade",negation:"negação",conditions:"condições",url:"link buscado: não",version:"versão",score:"pontuação",matched:"termos encontrados",claimN:"números da afirmação",recordN:"números do registro",blocked:"BLOQUEADO"}:(L==="ja"?{method:"方法：人が確認した公式記録との決定的な照合です。AIが真偽を判定することはありません。",numbers:"数字",polarity:"肯定・否定",negation:"否定表現",conditions:"条件",url:"リンク先の取得：なし",version:"バージョン",score:"スコア",matched:"一致した語",claimN:"入力の数字",recordN:"記録の数字",blocked:"不一致のため保留"}:{method:res.method,numbers:"numbers",polarity:"polarity",negation:"negation",conditions:"conditions",url:"URL fetched: no",version:"version",score:"score",matched:"matched",claimN:"numbers claim",recordN:"record",blocked:"BLOCKED"});
    h+='<details class="why"><summary>'+esc(T.why)+'</summary><div class="why-body">'+esc(W.method)+
      '<br>'+W.numbers+': ['+(ex.numbers.join(", ")||"—")+'] · '+W.polarity+': '+ex.polarity+(ex.negationTerms.length?' ('+W.negation+': '+esc(ex.negationTerms.join(", "))+')':'')+
      ' · '+W.conditions+': ['+(ex.conditions.join(", ")||"—")+'] · '+W.url+
      res.matches.map(function(m){return '<br>'+esc(m.id)+' · '+W.version+' '+esc(m.version)+': '+W.score+' '+m.why.score+'/'+m.why.threshold+' · '+W.matched+' ['+esc(m.why.matchedTerms.join(", "))+'] · '+W.claimN+' ['+(m.why.claimNumbers.join(", ")||"—")+'] vs '+W.recordN+' ['+(m.why.recordNumbers.join(", "))+'] · '+W.polarity+' '+m.why.polarity.claim+' vs '+m.why.polarity.proposition+(m.why.blocks.length?' · '+W.blocked+': '+esc(m.why.blocks.join("; ")):'');}).join("")+
      '</div></details></article>';
    if(window.TrustLensAI){
      var aiLang=TrustLensAI.detectLang(original||q);
      var langName={en:"English",pt:"Português",ja:"日本語"}[aiLang];
      var related=recs?TrustLensAI.semanticSearch(q,recs,3).filter(function(x){return !res.matches.some(function(m){return m.id===x.id;});}):[];
      var gloss=TrustLensAI.glossTerms(q,L);
      var caps=TrustLensAI.browserAI();
      h+='<section class="ai-panel"><p class="lbl">'+esc(T.aiTitle)+'</p>'+
        '<p class="ai-plain"><strong>'+esc(T.aiPlain)+':</strong> '+esc(TrustLensAI.explainPlain(res.state,res.matches[0],L))+'</p>'+
        (extraction&&extraction.extracted?'<p class="ai-row"><strong>'+esc(T.aiExtracted)+':</strong> “'+esc(q)+'”</p>':'')+
        '<p class="ai-row"><strong>'+esc(T.aiLang)+':</strong> '+esc(langName)+'</p>'+
        (gloss.length?'<p class="ai-row"><strong>'+esc(T.aiGloss)+':</strong> '+gloss.map(function(g){return esc(g.en)+' / '+esc(g.pt)+' / '+esc(g.ja);}).join(' · ')+'</p>':'')+
        (related.length?'<p class="ai-row"><strong>'+esc(T.aiRelated)+':</strong></p><div class="ai-related">'+related.map(function(x){return '<button class="ai-rel" data-q="'+esc(claimOf(x.record))+'">'+esc(claimOf(x.record))+' <span>'+Math.round(x.score*100)+'%</span></button>';}).join("")+'</div>':'')+
        '<div id="ai-groq"></div>'+
        '<p class="ai-note">'+esc(caps.any?T.aiModel:T.aiLocal)+'. '+esc(T.aiNote)+'</p></section>';
    }
    box.innerHTML=h;
    (function(){var slot=document.getElementById("ai-groq");if(!slot||!window.fetch)return;var ctrl=("AbortController" in window)?new AbortController():null;var tm=ctrl?setTimeout(function(){ctrl.abort();},12000):null;function fallback(){if(document.getElementById("ai-groq")===slot){slot.innerHTML='<p class="ai-row"><strong>'+esc(T.aiFallback)+':</strong> '+esc(T.aiFallbackNote)+'</p>';}}
    fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:original||q,lang:L}),signal:ctrl?ctrl.signal:undefined}).then(function(r){return r.ok?r.json():null;}).then(function(d){if(tm)clearTimeout(tm);if(d&&d.ok&&d.reply&&document.getElementById("ai-groq")===slot){slot.innerHTML='<p class="ai-row"><strong>'+esc(T.aiGroq||"Groq AI")+':</strong><br>'+esc(d.reply).replace(/\n/g,"<br>")+'</p>';}else fallback();}).catch(function(){if(tm)clearTimeout(tm);fallback();});})();
    box.querySelectorAll(".ai-rel").forEach(function(b){b.addEventListener("click",function(){document.getElementById("q").value=b.dataset.q;syncClear();check(b.dataset.q);});});
    var ne=document.getElementById("ne-example");if(ne)ne.addEventListener("click",function(){var ex=document.querySelector(".ex");if(ex)ex.click();});
    var nr=document.getElementById("ne-records");if(nr)nr.addEventListener("click",function(){show("records",true);});
}
document.getElementById("go").addEventListener("click",function(){check(document.getElementById("q").value);});
setBase();
/* views + bottom nav */
var views=document.querySelectorAll(".view"),navs=document.querySelectorAll(".nav button");
var currentView="check",scrollMem={};
var suppressPush=false,navStack=["check"];
function show(id,restore){
  var cur=document.getElementById("view-"+currentView);
  if(cur&&currentView!==id)scrollMem[currentView]=window.scrollY;
  currentView=id;
  views.forEach(function(v){var on=v.id==="view-"+id;v.classList.toggle("on",on);v.setAttribute("aria-hidden",on?"false":"true");if(on)v.removeAttribute("inert");else v.setAttribute("inert","");});
  var tab=id==="result"?"check":(id==="detail"?"records":id);
  navs.forEach(function(n){var on=n.dataset.view===tab;n.classList.toggle("on",on);if(on)n.setAttribute("aria-current","page");else n.removeAttribute("aria-current");});
  document.body.classList.toggle("in-result",id==="result");
  if(!suppressPush){try{history.pushState({tlView:id},"","#"+id);navStack.push(id);}catch(e){}}
  window.scrollTo({top:restore?(scrollMem[id]||0):0,behavior:"instant"});
}
try{history.replaceState({tlView:"check"},"","#check");}catch(e){}
addEventListener("popstate",function(e){
  var id=(e.state&&e.state.tlView)||"check";
  if(navStack.length>1&&navStack[navStack.length-2]===id)navStack.pop();
  else if(navStack[navStack.length-1]!==id)navStack=[id];
  suppressPush=true;show(id,true);suppressPush=false;
});
function goBack(fallback){
  if(navStack.length>1&&navStack[navStack.length-1]===currentView){history.back();return;}
  show(fallback,true);
}
navs.forEach(function(n){n.addEventListener("click",function(){
  if(n.dataset.view===currentView||(n.dataset.view==="check"&&currentView==="result")){show(n.dataset.view);return;}
  show(n.dataset.view,true);
});});
var homeBtn=document.getElementById("home");
if(homeBtn)homeBtn.addEventListener("click",function(){show("check");window.scrollTo({top:0,behavior:"smooth"});});
/* records for this language's automatic official base */
var recCat=null,recQuery="";
function normRec(x){return String(x||"").normalize("NFKC").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function renderRecords(){
  var wrap=document.getElementById("records");if(!wrap||!DATA)return;
  var recs=DATA;
  var list=recs.filter(function(r){
    if(recCat&&r.category!==recCat)return false;
    if(!recQuery)return true;
    var hay=normRec([r.id,r.claim,PT_CLAIMS[r.id],JA_CLAIMS[r.id],EN_CLAIMS[r.id],r.service,PT_SVC[r.service],JA_SVC[r.service],EN_SVC[r.service],r.category,PT_CAT[r.category],JA_CAT[r.category],r.source.exact_excerpt].join(" "));
    return recQuery.split(/\s+/).every(function(w){return hay.indexOf(w)>-1;});
  });
  var cnt=document.getElementById("rec-count");if(cnt)cnt.textContent=T.recCount(list.length);
  if(!list.length){wrap.innerHTML='<div class="empty"><div class="empty-ic">⌕</div><p>'+esc(T.recNone)+'</p></div>';return;}
  wrap.innerHTML=list.map(function(r){
    var st=T.states[r.state]||["",r.state,""];
    return '<button class="rec-row" data-id="'+esc(r.id)+'"><span class="rec-ic '+r.state+'">'+st[0]+'</span><span class="rec-main"><span class="rec-title">'+esc(claimsMap()[r.id]||r.claim)+'</span><span class="rec-meta">'+esc(svcMap()[r.service]||r.service)+' · '+esc(fmtDate(r.consulted_on))+'</span></span><span class="rec-state '+r.state+'">'+esc(st[1])+'</span><span class="arrow" aria-hidden="true">›</span></button>';
  }).join("");
  wrap.querySelectorAll(".rec-row").forEach(function(b){b.addEventListener("click",function(){
    var r=DATA.filter(function(x){return x.id===b.dataset.id;})[0];if(r)openDetail(r);
  });});
}
function openDetail(r){
  var st=T.states[r.state]||["",r.state,""];
  var publisher=r.source.publisher||"Official source";
  document.getElementById("detail").innerHTML=
    '<article class="detail-card"><div class="detail-top '+r.state+'"><div class="verdict-ic" aria-hidden="true">'+st[0]+'</div><p class="human">'+esc(st[2])+'</p><div class="state-line"><span>'+esc(st[1])+'</span></div><h2>'+esc(claimsMap()[r.id]||r.claim)+'</h2></div>'+
    '<section class="evidence"><p class="lbl">'+esc(T.evidence)+'</p><p class="source-name">'+esc(publisher)+'</p><blockquote>“'+esc(r.source.exact_excerpt||r.source.exact_excerpt)+'”</blockquote>'+
     '<div class="actions"><a class="btn primary" href="'+esc(r.source.url)+'" target="_blank" rel="noopener">'+esc(T.source)+'</a><a class="btn ghost" href="'+BASE+'records/'+esc(r.id)+'">'+esc(T.record)+'</a><button class="btn ghost" id="detail-share">'+esc(document.getElementById('share').textContent)+'</button></div></section>'+
    '<div class="kv"><b>'+esc(T.detailId)+'</b><span>'+esc(r.id)+'</span></div>'+
    '<div class="kv"><b>'+esc(T.detailSvc)+'</b><span>'+esc(svcMap()[r.service]||r.service)+'</span></div>'+
    '<div class="kv"><b>'+esc(T.detailCat)+'</b><span>'+esc(catMap()[r.category]||r.category)+'</span></div>'+
    '<div class="kv"><b>'+esc(T.detailDate)+'</b><span>'+esc(fmtDate(r.consulted_on))+'</span></div>'+
    '<div class="kv"><b>'+esc(T.detailVer)+'</b><span>'+esc(r.version)+'</span></div></article>';
  show("detail");var ds=document.getElementById("detail-share");if(ds)ds.addEventListener("click",function(){lastResult={q:claimsMap()[r.id]||r.claim,state:r.state,kind:r.state==="Conflicting"?"sources-diverge":null,base:BASEKEY,recordId:r.id,sourceUrl:r.source.url,publisher:r.source.publisher||null};document.getElementById("share").click();});
}
document.querySelectorAll(".fchip").forEach(function(c){c.addEventListener("click",function(){
  document.querySelectorAll(".fchip").forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false");});
  c.classList.add("on");c.setAttribute("aria-pressed","true");recCat=c.dataset.cat||null;renderRecords();
});});
(function(){
  var search=document.getElementById("rec-search"),searchClear=document.getElementById("rec-search-clear");
  if(search){
    search.addEventListener("input",function(){
      recQuery=normRec(search.value.trim());
      if(searchClear)searchClear.hidden=!search.value;
      renderRecords();
    });
    search.addEventListener("keydown",function(e){if(e.key==="Escape"&&search.value){search.value="";recQuery="";if(searchClear)searchClear.hidden=true;renderRecords();}});
  }
  if(searchClear)searchClear.addEventListener("click",function(){search.value="";recQuery="";searchClear.hidden=true;renderRecords();search.focus();});
})();
load().then(function(){renderRecords();}).catch(function(){var w=document.getElementById("records");if(w)w.innerHTML='<div class="empty"><div class="empty-ic">!</div><p>'+esc(T.loadFail)+'</p><button class="btn primary" id="rec-retry">'+esc(T.retry)+'</button></div>';var rb=document.getElementById("rec-retry");if(rb)rb.addEventListener("click",function(){location.reload();});});

/* --- app behaviours: onboarding, paste/clear, back/share, gestures, history --- */
function syncClear(){var c=document.getElementById("clear");if(c)c.hidden=!document.getElementById("q").value;}
document.getElementById("q").addEventListener("input",syncClear);syncClear();
var qEl=document.getElementById("q");
try{var draft=localStorage.tlDraft;if(draft&&!qEl.value){qEl.value=draft;syncClear();}}catch(e){}
qEl.addEventListener("input",function(){try{localStorage.tlDraft=qEl.value;}catch(e){}});
qEl.addEventListener("keydown",function(e){if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();check(qEl.value);}});
qEl.addEventListener("focus",function(){document.body.classList.add("kb-open");setTimeout(function(){document.getElementById("go").scrollIntoView({block:"nearest",behavior:"smooth"});},320);});
qEl.addEventListener("blur",function(){setTimeout(function(){document.body.classList.remove("kb-open");},120);});
if(window.visualViewport){visualViewport.addEventListener("resize",function(){document.documentElement.style.setProperty("--vvh",visualViewport.height+"px");});}
var pasteBtn=document.getElementById("paste");
if(pasteBtn)pasteBtn.addEventListener("click",function(){
  if(navigator.clipboard&&navigator.clipboard.readText){
    navigator.clipboard.readText().then(function(t){if(t){document.getElementById("q").value=t;try{localStorage.tlDraft=t;}catch(e){}syncClear();document.getElementById("q").focus();}}).catch(function(){document.getElementById("q").focus();toast(T.pasteFail);});
  }else{document.getElementById("q").focus();toast(T.pasteFail);}
});
var clearBtn=document.getElementById("clear");
if(clearBtn)clearBtn.addEventListener("click",function(){document.getElementById("q").value="";try{localStorage.removeItem("tlDraft");}catch(e){}syncClear();document.getElementById("q").focus();});
document.getElementById("back").addEventListener("click",function(){goBack("check");});
document.getElementById("again").addEventListener("click",function(){show("check");var ta=document.getElementById("q");ta.value="";try{localStorage.removeItem("tlDraft");}catch(e){}syncClear();ta.focus();});
function appUrl(){
  var path=L==="en"?"/":("/"+L+"/");
  return location.origin+path;
}
function recordUrl(){return lastResult.recordId?location.origin+"/records/"+lastResult.recordId:null;}
function shareText(){
  var st=lastResult.kind==="contradicted"?T.contradicted:(T.states[lastResult.state]||["",lastResult.state,""]);
  var lines=[T.shareTitle+": "+st[1]+" — “"+lastResult.q+"”"];
  if(recordUrl())lines.push(T.shareRecord+" "+lastResult.recordId+": "+recordUrl());
  if(lastResult.sourceUrl)lines.push(T.shareSource+(lastResult.publisher?" ("+lastResult.publisher+")":"")+": "+lastResult.sourceUrl);
  lines.push(T.shareApp+": "+appUrl());
  return lines.join("\n");
}
var lastFocus=null;
function closeSheet(){
  var sh=document.getElementById("share-sheet"),bd=document.getElementById("sheet-backdrop");
  if(sh)sh.hidden=true;if(bd)bd.hidden=true;
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
document.addEventListener("keydown",function(e){
  var sh=document.getElementById("share-sheet");
  if(sh&&!sh.hidden){
    if(e.key==="Escape"){closeSheet();return;}
    if(e.key==="Tab"){
      var f=sh.querySelectorAll("button,a[href]");if(!f.length)return;
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
    return;
  }
  var ob=document.getElementById("onboard");
  if(ob&&!ob.hidden&&e.key==="Escape")obClose();
});
document.getElementById("share").addEventListener("click",function(){
  if(!lastResult)return;
  if(navigator.share){navigator.share({title:T.shareTitle,text:shareText(),url:recordUrl()||appUrl()}).catch(function(err){if(err&&err.name==="AbortError")return;openSheet();});return;}
  openSheet();
});
function openSheet(){
  var sh=document.getElementById("share-sheet"),bd=document.getElementById("sheet-backdrop");
  if(!sh){if(navigator.clipboard)navigator.clipboard.writeText(shareText()).then(function(){toast(T.copied);});return;}
  document.getElementById("share-preview").textContent=shareText();
  document.getElementById("share-wa").href="https://wa.me/?text="+encodeURIComponent(shareText());
  document.getElementById("share-mail").href="mailto:?subject="+encodeURIComponent(T.shareTitle)+"&body="+encodeURIComponent(shareText());
  lastFocus=document.activeElement;bd.hidden=false;sh.hidden=false;var f=sh.querySelector("button,a[href]");if(f)f.focus();
}
["share-wa","share-mail"].forEach(function(id){var el=document.getElementById(id);if(el)el.addEventListener("click",function(){closeSheet();});});
var sc=document.getElementById("share-copy");
if(sc)sc.addEventListener("click",function(){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(shareText()).then(function(){closeSheet();toast(T.copied);}).catch(function(){toast(T.copyFail);});else toast(T.copyFail);});
var scl=document.getElementById("share-close");if(scl)scl.addEventListener("click",closeSheet);
var sbd=document.getElementById("sheet-backdrop");if(sbd)sbd.addEventListener("click",closeSheet);
var db=document.getElementById("detail-back");if(db)db.addEventListener("click",function(){goBack("records");});
/* offline state */
function syncOffline(){var b=document.getElementById("offline-bar");if(b)b.hidden=navigator.onLine;}
addEventListener("online",syncOffline);addEventListener("offline",syncOffline);syncOffline();
function toast(msg){
  var t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);
  requestAnimationFrame(function(){t.classList.add("show");});
  setTimeout(function(){t.classList.remove("show");setTimeout(function(){t.remove();},300);},2200);
}
var histClear=document.getElementById("hist-clear");
if(histClear)histClear.addEventListener("click",function(){try{localStorage.removeItem("tlHistory");}catch(e){}renderHistory();});
renderHistory();
/* swipe right on result = back (app gesture) */
var touchX=null,touchY=null;
document.addEventListener("touchstart",function(e){touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;},{passive:true});
document.addEventListener("touchend",function(e){
  if(touchX===null)return;
  var dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;
  var ob=document.getElementById("onboard");
  if(ob&&!ob.hidden&&Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6){obGo(dx<0?1:-1);}
  else if(document.body.classList.contains("in-result")&&dx>72&&Math.abs(dx)>Math.abs(dy)*1.6){goBack("check");}
  touchX=touchY=null;
},{passive:true});
/* onboarding: 3 screens, dismissible, once */
/* Onboarding persistence: ONE key for all languages + content hash.
   Seen once in EN/PT/JA = seen everywhere; bump OB_HASH only when the
   onboarding content materially changes, then it shows once again.
   Cookie backup covers storage-eviction cases. */
var OB_HASH="ob-v3-2026-12-18";
function obSeen(){
  try{
    if(localStorage.tlOnboarded===OB_HASH)return true;
    if(localStorage.tlOnboarded_en||localStorage.tlOnboarded_pt||localStorage.tlOnboarded_ja){obMarkSeen();return true;}
  }catch(e){}
  return document.cookie.indexOf("tlOnboarded="+OB_HASH)>-1;
}
function obMarkSeen(){
  try{localStorage.tlOnboarded=OB_HASH;}catch(e){}
  try{document.cookie="tlOnboarded="+OB_HASH+";max-age=31536000;path=/;SameSite=Lax";}catch(e){}
}

var obIndex=0;
function obRender(){
  var track=document.getElementById("ob-track");if(!track)return;
  track.style.transform="translateX(-"+(obIndex*100)+"%)";
  document.querySelectorAll("#ob-dots span").forEach(function(d,i){d.classList.toggle("on",i===obIndex);});
  document.getElementById("ob-next").textContent=obIndex===2?(L==="pt"?"Começar a verificar":(L==="ja"?"確認をはじめる":"Start checking")):(L==="pt"?"Continuar":(L==="ja"?"続ける":"Continue"));
}
function obGo(dir){obIndex=Math.min(2,Math.max(0,obIndex+dir));obRender();}
function obClose(){
  var ob=document.getElementById("onboard");if(!ob)return;
  ob.classList.add("hide");obMarkSeen();
  setTimeout(function(){ob.hidden=true;},320);
}
(function(){
  var ob=document.getElementById("onboard");if(!ob)return;
  var seen=obSeen();
  if(!seen){ob.hidden=false;obRender();var sk=document.getElementById("ob-skip");if(sk)sk.focus();}
  document.getElementById("ob-skip").addEventListener("click",obClose);
  document.getElementById("ob-next").addEventListener("click",function(){if(obIndex===2)obClose();else obGo(1);});
var replay=document.getElementById("replay-intro");
if(replay){replay.textContent=T.replay;replay.addEventListener("click",function(){var ob=document.getElementById("onboard");obIndex=0;ob.classList.remove("hide");ob.hidden=false;obRender();});}
var installHelp=document.getElementById("install-help");if(installHelp)installHelp.textContent=T.installHelp;
var initial=(location.hash||"").replace("#","");
if(["records","how"].indexOf(initial)>-1){suppressPush=true;show(initial,true);suppressPush=false;navStack=["check",initial];try{history.replaceState({tlView:initial},"","#"+initial);}catch(e){}}
})();
})();
