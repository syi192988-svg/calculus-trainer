# calculus-trainer
An AI-assisted interactive calculus learning tool for university students.

## 题库与来源

现有 42 道不定积分题（每类 14 道）。新增 12 道题：6 道教材数学原式、6 道配对变式；提示与推导为独立编写。教材原式和变式依据均以 `source.kind`、`book`、`section`、`exercise`、`url` 标注，解析面板显示出处。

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
