const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const {check, normalize} = require("../js/checker");
const questions = vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../js/questions.js"),"utf8")+"\nquestions;");
const fixtures = [
  [
    "∫ x/√(1+x²) dx",
    "x/sqrt(1+x^2)",
    [
      -2,
      0,
      2
    ]
  ],
  [
    "∫ x³/√(1+x²) dx",
    "x^3/sqrt(1+x^2)",
    [
      -2,
      0,
      2
    ]
  ],
  [
    "∫ x²/(x³−3)² dx",
    "x^2/(x^3-3)^2",
    [
      -2,
      0,
      2,
      3
    ]
  ],
  [
    "∫ x²/(x³−3) dx",
    "x^2/(x^3-3)",
    [
      -2,
      0,
      2,
      3
    ]
  ],
  [
    "∫ dx/(x²√(1−x²))",
    "1/(x^2*sqrt(1-x^2))",
    [
      -0.8,
      -0.3,
      0.3,
      0.8
    ]
  ],
  [
    "∫ dx/((x−1)²√(4−(x−1)²))",
    "1/((x-1)^2*sqrt(4-(x-1)^2))",
    [
      -0.7,
      0.4,
      1.5,
      2.6
    ]
  ],
  [
    "∫ dx/(1+x²)²",
    "1/(1+x^2)^2",
    [
      -2,
      0,
      2
    ]
  ],
  [
    "∫ x²/(1+x²)² dx",
    "x^2/(1+x^2)^2",
    [
      -2,
      0,
      2
    ]
  ],
  [
    "∫ x·sin(2x) dx",
    "x*sin(2*x)",
    [
      -2,
      0,
      2
    ]
  ],
  [
    "∫ x²·sin(2x) dx",
    "x^2*sin(2*x)",
    [
      -2,
      0,
      2
    ]
  ],
  [
    "∫ x²·ln(x) dx",
    "x^2*ln(x)",
    [
      0.3,
      1,
      2
    ]
  ],
  [
    "∫ x²·ln(2x) dx",
    "x^2*ln(2*x)",
    [
      0.3,
      1,
      2
    ]
  ]
];
// Only evaluate trusted, checked-in test expressions; never user input.
function fn(expr) {
  const e = expr.replace(/ln\(\|([^|]+)\|\)/g,"ln(abs($1))")
    .replace(/\^/g,"**").replace(/\b(arctan|atan|sqrt|ln|abs|sin|cos)\(/g,
      (_, name)=>"Math."+({arctan:"atan",ln:"log"}[name] || name)+"(");
  // JS requires parentheses around a negative exponentiation base.
  return new Function("x","return "+e.replace(/-x\*\*2/g,"-(x**2)"));
}
const added=questions.filter(q=>q.source);
assert.equal(added.length,fixtures.length);
assert.equal(new Set(questions.map(q=>q.q)).size,questions.length);
for(const q of added){
  assert.ok(q.h.length>=2 && q.s.includes("+C") && q.domain);
  assert.ok(q.source.url.startsWith("https://openstax.org/"));
  assert.ok(added.some(p=>p.source.exercise===q.source.exercise && p.type===q.type && p.source.kind!==q.source.kind));
  const [,integrand,points]=fixtures.find(f=>f[0]===q.q);
  for(const a of q.a){
    assert(check(a+" + C",q.a));
    assert(check(a.replaceAll("^","**"),q.a));
    assert(!check(a+"+x",q.a));
    const F=fn(a), f=fn(integrand);
    for(const x of points){
      const h=1e-5, d=(F(x+h)-F(x-h))/(2*h), expected=f(x);
      assert.ok(Math.abs(d-expected)<1e-5*Math.max(1,Math.abs(expected)),q.q+" | "+a+" at "+x+": "+d+" != "+expected);
    }
  }
}
console.log(questions.length+" questions; "+added.length+" sourced questions checked");
