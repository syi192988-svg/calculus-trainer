# calculus-trainer
An AI-assisted interactive calculus learning tool for university students.

## 题库与来源

积分专题现有 42 道不定积分题（每类 14 道）。新增 12 道题：6 道教材数学原式、6 道配对变式；提示与推导为独立编写。教材原式和变式依据均以 `source.kind`、`book`、`section`、`exercise`、`url` 标注，解析面板显示出处。

- Gilbert Strang、Edwin “Jed” Herman，OpenStax [Calculus Volume 1 §5.5](https://openstax.org/books/calculus-volume-1/pages/5-5-substitution)：#265、#281（第一类换元）。
- 同作者，[Calculus Volume 2 §3.3](https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution)：#139、#140（第二类换元）。
- 同作者，[Calculus Volume 2 §3.1](https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts)：#11、#27（分部积分）。

原题采用数学表达式，不复制教材文字解析；变式非教材原题。教材可免费访问，网站标注 CC BY-NC-SA 4.0；如需再使用教材原文，应遵守其许可条款。

### 测试

```sh
node tests/checker.test.js
node tests/questions.test.js
```

判题仍为规范化字符串匹配，不进行符号等价判断。新增题目的常见等价写法列在 `a` 中，每个预设答案都通过判题及定义域内多点中心差分求导检查（数值检查仅是回归验证，并非符号证明）。

## 高数上册综合训练

题库已扩充至 72 道：原积分 42 道，另有极限、求导、微分、中值定理、洛必达法则、泰勒公式各 5 道。新增题目为独立设计，按类别训练，解析包含方法的适用条件。极限填数值或结论，求导填导数，微分题根据题意填含 dx 的表达式或近似值；泰勒多项式不带余项。只有不定积分可省略 +C。

概念参考（非题目原文）：
- [微分和线性近似](https://openstax.org/books/calculus-volume-1/pages/4-2-linear-approximations-and-differentials)
- [中值定理](https://openstax.org/books/calculus-volume-1/pages/4-4-the-mean-value-theorem)
- [洛必达法则](https://openstax.org/books/calculus-volume-1/pages/4-8-lhopitals-rule)
- [泰勒和麦克劳林展开](https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series)

运行全部测试：`node --test tests/*.test.js`。
