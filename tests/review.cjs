const assert = require('node:assert/strict');
const {test} = require('node:test');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const languages = ['', 'pt/', 'fr/', 'de/', 'es/'];
const suite = ["ai-compliance-auditor", "security-awareness-coach", "zion-ai-vendor-risk", "zion-ai-threat-modeler"];
for (const path of languages) {
  const page = read(path + 'index.html');
  test((path || 'en') + ' review form, translations and related apps', () => {
    assert.equal(page.match(/type="checkbox"/g).length, 4);
    assert.equal(page.match(/aria-current="page"/g).length, 1);
    const header = page.match(/<header>[\s\S]*?<\/header>/)[0];
    assert.equal(header.match(/<a [^>]*hreflang=/g).length, 5);
    assert.equal(page.match(/<a [^>]*hreflang=/g).length, 6); // Exactly one added native recovery guide.
    assert.match(page, /method="dialog"/);
    for (const app of suite) {
      assert.ok(page.includes('https://ziontechgroup.com/' + app + '/' + path + '"'));
    }
    assert.ok(page.includes('/discovery/#dq'));
    assert.doesNotMatch(page, /discovery-written-pilot-brief|\$99/);
    assert.doesNotMatch(read('review.js'), /fetch\(|localStorage|innerHTML|XMLHttpRequest/);
  });
}

const vm=require('node:vm');
const contracts={
  "en": {
    "note": "Fictional handoff: the form records three requests DEMO-A, DEMO-B and DEMO-C; the receiving queue contains DEMO-A, DEMO-A and DEMO-C. Both totals are three, yet DEMO-B is missing and DEMO-A is duplicated. A matching total is not a reconciled handoff. If the team has not agreed how to identify both discrepancies and resolve them with a named owner and next check, leave the third box unmarked even if the other steps are evidenced. Record the comparison separately using fictional identifiers only. All four marks still need human review; this exercise does not inspect queues, detect incidents or authorize changes.",
    "label": "Review a separate fictional recovery data-quality example",
    "limit": "The separate guide calls for reconciling missing restored records after service recovery. It does not read this exercise, monitor data or transfer any checklist state.",
    "href": "https://ziontechgroup.com/zion-app-network/brief/en/data-quality-watchdog.html#task-example",
    "lang": "en"
  },
  "pt": {
    "note": "Transferência fictícia: o formulário registra três solicitações DEMO-A, DEMO-B e DEMO-C; a fila receptora contém DEMO-A, DEMO-A e DEMO-C. Ambos os totais são três, porém DEMO-B está ausente e DEMO-A está duplicada. Totais iguais não demonstram uma transferência reconciliada. Se a equipe não combinou como identificar e resolver as duas divergências com responsável e próxima verificação, deixe a terceira caixa desmarcada, mesmo com evidências das outras etapas. Registre a comparação separadamente usando apenas identificadores fictícios. As quatro marcações ainda exigem revisão humana; este exercício não inspeciona filas, detecta incidentes nem autoriza mudanças.",
    "label": "Veja o exemplo fictício separado de qualidade de dados na recuperação",
    "limit": "O guia separado orienta reconciliar registros ausentes após a recuperação do serviço. Não lê este exercício, monitora dados nem transfere estados da lista.",
    "href": "https://ziontechgroup.com/zion-app-network/brief/pt/data-quality-watchdog.html#task-example",
    "lang": "pt-BR"
  },
  "es": {
    "note": "Transferencia ficticia: el formulario registra tres solicitudes DEMO-A, DEMO-B y DEMO-C; la cola receptora contiene DEMO-A, DEMO-A y DEMO-C. Ambos totales son tres, pero falta DEMO-B y DEMO-A está duplicada. Totales iguales no prueban una transferencia conciliada. Si el equipo no ha acordado cómo identificar y resolver ambas discrepancias con una persona responsable y la próxima comprobación, deja la tercera casilla sin marcar aunque haya evidencia de los demás pasos. Registra la comparación por separado usando solo identificadores ficticios. Las cuatro marcas siguen requiriendo revisión humana; este ejercicio no inspecciona colas, detecta incidentes ni autoriza cambios.",
    "label": "Consulta el ejemplo ficticio independiente de calidad de datos en la recuperación",
    "limit": "La guía independiente pide conciliar registros restaurados que faltan tras recuperar el servicio. No lee este ejercicio, monitoriza datos ni transfiere el estado de la lista.",
    "href": "https://ziontechgroup.com/zion-app-network/brief/es/data-quality-watchdog.html#task-example",
    "lang": "es"
  },
  "fr": {
    "note": "Transmission fictive : le formulaire enregistre trois demandes DEMO-A, DEMO-B et DEMO-C ; la file de réception contient DEMO-A, DEMO-A et DEMO-C. Les deux totaux sont trois, mais DEMO-B manque et DEMO-A est en double. Des totaux égaux ne prouvent pas une transmission rapprochée. Si l’équipe n’a pas convenu de la manière d’identifier et de résoudre les deux écarts avec un responsable et la prochaine vérification, laissez la troisième case décochée même si les autres étapes sont documentées. Consignez la comparaison séparément avec des identifiants fictifs uniquement. Quatre cases cochées nécessitent toujours une revue humaine ; cet exercice n’inspecte pas les files, ne détecte pas d’incidents et n’autorise aucune modification.",
    "label": "Consulter l’exemple fictif distinct de qualité des données après restauration",
    "limit": "Le guide distinct invite à rapprocher les enregistrements manquants après restauration du service. Il ne lit pas cet exercice, ne surveille pas les données et ne transfère pas l’état de la liste.",
    "href": "https://ziontechgroup.com/zion-app-network/brief/fr/data-quality-watchdog.html#task-example",
    "lang": "fr"
  },
  "de": {
    "note": "Fiktive Übergabe: Das Formular erfasst drei Anfragen DEMO-A, DEMO-B und DEMO-C; die empfangende Warteschlange enthält DEMO-A, DEMO-A und DEMO-C. Beide Summen sind drei, doch DEMO-B fehlt und DEMO-A ist doppelt vorhanden. Gleiche Summen belegen keinen abgeglichenen Übergabevorgang. Hat das Team nicht vereinbart, wie beide Abweichungen erkannt und mit einem Verantwortlichen sowie einem nächsten Prüftermin behoben werden, lassen Sie das dritte Kästchen frei, auch wenn die übrigen Schritte belegt sind. Halten Sie den Vergleich separat und nur mit fiktiven Kennungen fest. Auch vier Markierungen erfordern menschliche Prüfung; diese Übung prüft keine Warteschlangen, erkennt keine Vorfälle und genehmigt keine Änderungen.",
    "label": "Das separate fiktive Beispiel zur Datenqualität bei der Wiederherstellung prüfen",
    "limit": "Der separate Leitfaden empfiehlt den Abgleich fehlender wiederhergestellter Datensätze nach dem Wiederanlauf. Er liest diese Übung nicht aus, überwacht keine Daten und übernimmt keinen Prüflistenstatus.",
    "href": "https://ziontechgroup.com/zion-app-network/brief/de/data-quality-watchdog.html#task-example",
    "lang": "de"
  }
};
function staticCheck(html,v){
 const note='<p id="handoff-reconciliation-example">'+v.note+'</p>';
 const link='<a id="recovery-quality-link" href="'+v.href+'" lang="'+v.lang+'" hreflang="'+v.lang+'" aria-describedby="recovery-quality-note">'+v.label+'</a>';
 assert.ok(html.includes(note));assert.ok(html.includes(link));assert.ok(html.includes('<p id="recovery-quality-note">'+v.limit+'</p>'));
 assert.equal((html.match(/(?:^|\s)id="recovery-quality-link"/g)||[]).length,1);
 assert.ok(html.includes('<html lang="'+v.lang+'">'));assert.ok(read('README.md').includes(v.href));assert.equal(new URL(v.href).search,'');
}
function exercise(html,lang){
 const element=()=>({textContent:'',children:[],fn:{},
  replaceChildren(...children){this.children=children;},append(...children){this.children.push(...children);},
  addEventListener(e,f){this.fn[e]=f;},focus(){this.focused=true;}
 });
 const labels=JSON.parse(html.match(/<script id="labels" type="application\/json">([\s\S]*?)<\/script>/)[1]);
 const items=Array.from(html.matchAll(/<label><input type="checkbox"><span>([^<]+)<\/span><\/label>/g),m=>m[1]);
 const fields=items.map(x=>({checked:false,closest:()=>({textContent:x})}));
 const progress=element(),open=element(),form=element(),label={textContent:JSON.stringify(labels)};
 vm.runInNewContext(read('review.js'),{document:{getElementById:id=>({open,review:form,progress,labels:label}[id]),querySelectorAll:()=>fields,createElement:element}});
 const result=()=>[open.children[0]?.textContent,open.children[1]?.children.map(c=>c.textContent)];
 assert.equal(progress.textContent,labels[2]+' · 0 / 4');
 for(const i of [0,1,3])fields[i].checked=true;
 form.fn.input();assert.equal(progress.textContent,labels[2]+' · 3 / 4');
 let prevented=false;form.fn.submit({preventDefault(){prevented=true;}});assert.ok(prevented);
 assert.deepEqual(result(),[labels[3],[items[2]]]);assert.equal(open.focused,true);
 fields[2].checked=true;form.fn.input();form.fn.submit({preventDefault(){}});
 assert.deepEqual(result(),[labels[2]+' · 4 / 4',[labels[4]]]);
 form.fn.reset({preventDefault(){}});assert.ok(fields.every(x=>!x.checked));assert.equal(progress.textContent,labels[2]+' · 0 / 4');assert.equal(open.children.length,0);
}
for(const [code,v] of Object.entries(contracts)){
 test(code+' native recovery reconciliation and independent human decision',()=>{
  const page=read((code==='en'?'':code+'/')+'index.html');staticCheck(page,v);
  assert.throws(()=>staticCheck(page.replace(v.href,'https://ziontechgroup.com/'),v));
  assert.throws(()=>staticCheck(page.replace('id="recovery-quality-link"','data-id="recovery-quality-link"'),v));
  assert.throws(()=>staticCheck(page.replace(v.note,'Automatic incident detected'),v));
  exercise(page,v.lang);
 });
}
