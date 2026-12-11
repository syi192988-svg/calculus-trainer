const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const {check} = require("../js/checker");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const questions=vm.runInNewContext(read("js/questions.js")+"\nquestions;");
const expected={
  "4":["4","3/2","5/2","不存在","3/2"],
  "5":["x^2*e^x*(x+3)","2*x/(1+x^2)","3*sin(6*x)","-3/4","(1-x^2)/(1+x^2)^2"],
  "6":["x*dx/sqrt(1+x^2)","2*dx/(2*x+1)","2.01","pi/5","0.02"],
  "7":["2","sqrt(21)/3","14/9","否","2"],
  "8":["2","9/2","0","0","2/3"],
  "9":["1+2*x+2*x^2","x-x^2/2+x^3/3","2*x-4*x^3/3","(x-1)-(x-1)^2/2","1/2"]
};
assert.equal(questions.length,72);
for(const [type,answers] of Object.entries(expected)){
  const group=questions.filter(q=>q.type===type);
  assert.equal(group.length,answers.length);
  group.forEach((q,i)=>{
    assert.equal(q.origin,"自主设计");
    assert.ok(q.domain && q.h.length>=2 && q.s && q.answerKind);
    assert.ok(check(answers[i],q.a,false),q.q);
    for(const a of q.a){
      assert.ok(check(a,q.a,false));
      assert.ok(!check(a+" + C",q.a,false));
      assert.ok(!check(a+"+123",q.a,false));
    }
  });
}
// Exercise actual UI wiring for each category and a mixed selection in a minimal DOM.
const html=read("index.html");
const elements=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],{value:"",textContent:"",placeholder:""}]));
elements.mode.value="all";
const context=vm.createContext({document:{getElementById:id=>elements[id]},localStorage:{getItem:()=>null,setItem:()=>{}},Math:Object.create(Math)});
context.Math.random=()=>0;
for(const p of ["js/questions.js","js/checker.js","js/app.js"])vm.runInContext(read(p),context);
assert.match(elements["answer-label"].textContent,/原函数/);
for(const type of ["1","2","3",...Object.keys(expected)]){
  assert.ok(html.includes('value="'+type+'"'));
  elements.mode.value=type;elements.mode.onchange();
  const q=vm.runInContext("current",context);
  assert.equal(q.type,type);
  assert.equal(elements.question.textContent,q.q);
  elements.hint.onclick();assert.equal(elements.detail.textContent,q.h[0]);
  elements.answer.value=q.a[0]+(Number(type)<=3?" + C":"");
  elements.form.onsubmit({preventDefault(){}});
  assert.equal(elements.feedback.textContent,"正确。");
  const original=q;elements.next.onclick();
  assert.notEqual(vm.runInContext("current",context),original);
  elements.solution.onclick();assert.ok(elements.detail.textContent.includes(vm.runInContext("current.s",context)));
}
console.log("30 new exercises and 9 category UI flows checked");
