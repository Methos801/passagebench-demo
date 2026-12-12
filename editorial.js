const find = id => document.getElementById(id);
const results = [
["Eight more matches cleared for review","Five local models answered 40 questions each. Of 200 saved answers, 149 matched the expected terms and figures. The new verifier recognized three section references and recomputed five amounts.","Prior verifier",109,"PassageBench 0.3.3",117,149,"Of the other 51 answers, 37 still cleared, down from 38. A reviewer still needs to check meaning and completeness.","numeric"],
["A routing check helped the 9B model","We replayed the same Qwen3.5 9B replies. Adding a decision model helped choose the review mode and delivered more audited answers per repeat.","Rules alone",29,"Rules + decision model",43,54,"Correct routing rose from 6 to 8 of 11 requests. These figures describe a replay, not a live speed test.","routing-results"],
["Who should choose the review mode?","In a six-request pilot, we compared Ornith 35B choosing its own route with a separate decision model called Kev working alongside rules.","Ornith alone · Mac",3,"Rules + Kev · Windows",5,6,"The two configurations used different machines. The sample is small and measures routing decisions only.","routing-results"],
["Two more answers on three packets","Bonsai 27B reviewed a contract, a property record and a declaration. The two additional matches came from the declaration.","Direct prompt",41,"With PassageBench",43,43,"Results varied by task. On 27 shorter packets, direct prompting was faster and found more exact passages on both tested models.","paired-review"]
];
function select(group, button){
 document.querySelectorAll(group).forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
}
document.querySelectorAll("[data-doc]").forEach(button=>button.onclick=()=>{
 select("[data-doc]",button);
 const draft=button.dataset.doc==="draft";
 find("signed").hidden=draft;find("draft").hidden=!draft;
 find("source").href="sample/harbor/"+(draft?"amendment":"agreement")+".md";
});
function chart(button){
 select("[data-chart]",button);
 const [title,summary,a,x,b,y,n,limit,anchor]=results[button.dataset.chart];
 find("heading").textContent=title;find("summary").textContent=summary;
 find("bars").innerHTML=[[a,x],[b,y]].map(([name,value])=>'<div class="row"><span>'+name+'</span><b>'+value+' / '+n+'</b></div><div class="track" aria-hidden="true"><div style="width:'+100*value/n+'%"></div></div>').join("");
 find("limit").textContent=limit;find("details").href="benchmarks.html#"+anchor;
}
document.querySelectorAll("[data-chart]").forEach(b=>b.onclick=()=>chart(b));
chart(document.querySelector("[data-chart]"));
if(location.hash==="#notice-recipient")find("notice-recipient").open=true;