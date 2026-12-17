<!-- slide -->
---
id: "ch01-p105"
title: "第五节 · 条件概率"
type: "section"
original: "105"
---

:::card 01
条件概率
:::

:::fragment
:::card 02
乘法定理
:::
:::

:::fragment
:::card 03
全概率公式与贝叶斯公式
:::
:::

:::fragment
:::card 04
小结
:::
:::

:::notes
来源：第一章原课件第 105 页。
:::

<!-- slide -->
---
id: "ch01-p106"
title: "条件改变，概率也会改变"
type: "normal"
original: "106"
---

:::example 例
抛掷硬币 2 次。$A$：至少一次字面朝上；$B$：两次出现同一面。
:::

:::fragment
$$
S=\{HH,HT,TH,TT\},\quad A=\{HH,HT,TH\},\quad B=\{HH,TT\}.
$$
:::

:::fragment
$$
P(B)=\frac24=\frac12,\qquad P(B\mid A)=\frac13.
$$
:::

:::fragment
$$
P(B\mid A)=\frac{P(AB)}{P(A)}=\frac{1/4}{3/4}\ne P(B).
$$
:::

:::notes
来源：第一章原课件第 106 页。
:::

<!-- slide -->
---
id: "ch01-p107"
title: "条件概率的定义"
type: "normal"
original: "107"
---

:::definition
设 $A,B$ 是两个事件，且 $P(A)>0$。称

$$
P(B\mid A)=\frac{P(AB)}{P(A)}.
$$

为在事件 $A$ 发生的条件下，事件 $B$ 发生的**条件概率**。
:::

:::fragment
同样，当 $P(B)>0$ 时，

$$
P(A\mid B)=\frac{P(AB)}{P(B)}.
$$
:::

:::notes
来源：第一章原课件第 107 页。
:::

<!-- slide -->
---
id: "ch01-p108"
title: "条件概率的性质"
type: "normal"
original: "108"
---

$$
P(B\mid A)\ge0.
$$

:::fragment
$$
P(S\mid B)=1,\qquad P(\varnothing\mid B)=0.
$$
:::

:::fragment
若 $B_1,B_2,\ldots$ 两两互斥，则

$$
P\!\left(\bigcup_{i=1}^{\infty}B_i\mid A\right)=\sum_{i=1}^{\infty}P(B_i\mid A).
$$
:::

:::notes
来源：第一章原课件第 108 页。
:::

<!-- slide -->
---
id: "ch01-p108-1"
title: "条件概率的加法与对立事件公式"
type: "normal"
original: "108"
---

$$
\begin{aligned}P(A_1\cup A_2\mid B)&=P(A_1\mid B)+P(A_2\mid B)\\&\quad{}-P(A_1A_2\mid B).\end{aligned}
$$

:::fragment
$$
P(A\mid B)=1-P(\overline A\mid B).
$$
:::

:::notes
来源：第一章原课件第 108 页。
:::

<!-- slide -->
---
id: "ch01-p109"
title: "乘法定理"
type: "normal"
original: "109"
---

当 $P(A)>0$ 时，

:::fragment
:::theorem
$$
P(AB)=P(B\mid A)P(A).
$$
:::
:::

:::fragment
对于三个事件，设 $P(AB)>0$：

$$
P(ABC)=P(C\mid AB)P(B\mid A)P(A).
$$
:::

:::notes
来源：第一章原课件第 109 页。
:::

<!-- slide -->
---
id: "ch01-p109-1"
title: "乘法定理：n 个事件"
type: "normal"
original: "109"
---

设 $n\ge2$，$P(A_1A_2\cdots A_{n-1})>0$，则

:::fragment
$$
\begin{aligned}P(A_1A_2\cdots A_n)&=P(A_n\mid A_1\cdots A_{n-1})\\&\quad{}\times P(A_{n-1}\mid A_1\cdots A_{n-2})\\&\quad{}\times\cdots\times P(A_2\mid A_1)P(A_1).\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 109 页。
:::

<!-- slide -->
---
id: "ch01-p110"
title: "无放回抽样的条件概率"
type: "normal"
original: "110"
---

:::example 例 1
有 3 件一等品、1 件二等品，共 4 件产品。无放回地取 2 次，每次 1 件。若第 1 次取到一等品，求第 2 次取到一等品的概率。
:::

:::fragment
**解**　$(i,j)$ 表示两次分别取到第 $i,j$ 号产品。把一等品编号为 1、2、3，二等品为 4。

$$
S=\{(1,2),(1,3),(1,4),(2,1),(2,3),(2,4),\ldots,(4,1),(4,2),(4,3)\}.
$$
:::

:::notes
来源：第一章原课件第 110 页。
:::

<!-- slide -->
---
id: "ch01-p111"
title: "抽样的条件样本空间"
type: "normal"
original: "111"
---

$A$：第 1 次为一等品；$B$：第 2 次为一等品。

:::fragment
$$
\begin{aligned}A=\{&(1,2),(1,3),(1,4),(2,1),(2,3),(2,4),\\&(3,1),(3,2),(3,4)\},\\AB=\{&(1,2),(1,3),(2,1),(2,3),(3,1),(3,2)\}.\end{aligned}
$$
:::

:::fragment
$$
P(B\mid A)=\frac{P(AB)}{P(A)}=\frac{6/12}{9/12}=\frac23.
$$
:::

:::notes
来源：第一章原课件第 111 页。
:::

<!-- slide -->
---
id: "ch01-p112"
title: "寿命超过 20 年后的条件概率"
type: "normal"
original: "112"
---

:::example 例 2
某动物寿命超过 20 年的概率为 0.8，超过 25 年的概率为 0.4。已知它活过 20 年，求它活过 25 年的概率。
:::

:::fragment
**解**
:::

:::fragment
$$
P=\frac{0.4}{0.8}=0.5.
$$
:::

:::notes
来源：第一章原课件第 112 页。
:::

<!-- slide -->
---
id: "ch01-p113"
title: "抽签顺序影响中奖机会吗？"
type: "normal"
original: "113"
---

:::example 例 3
5 张签中，2 张写“有”，3 张为空白。5 人依次抽签，抽签次序是否影响抽到“有”的概率？
:::

:::fragment
**解**　$A_i$ 表示“第 $i$ 人抽到有”，$i=1,\ldots,5$。

$$
P(A_1)=\frac25.
$$
:::

:::fragment
$$
P(A_2)=P(A_2S)=P\bigl(A_2(A_1\cup\overline A_1)\bigr).
$$
:::

:::notes
来源：第一章原课件第 113 页。
:::

<!-- slide -->
---
id: "ch01-p114"
title: "第二人的抽签概率"
type: "normal"
original: "114"
---

$$
\begin{aligned}P(A_2)&=P(A_2A_1)+P(A_2\overline A_1)\\&=P(A_2\mid A_1)P(A_1)+P(A_2\mid\overline A_1)P(\overline A_1)\\&=\frac14\frac25+\frac24\frac35=\frac25.\end{aligned}
$$



:::notes
来源：第一章原课件第 114 页。
:::

<!-- slide -->
---
id: "ch01-p114-1"
title: "第三人的抽签概率：事件展开"
type: "normal"
original: "114"
---

$$
\begin{aligned}P(A_3)&=P(A_3A_1\overline A_2\cup A_3\overline A_1A_2\cup A_3\overline A_1\overline A_2)\\&=P(A_3A_1\overline A_2)+P(A_3\overline A_1A_2)+P(A_3\overline A_1\overline A_2).\end{aligned}
$$

:::notes
来源：第一章原课件第 114 页。
:::

<!-- slide -->
---
id: "ch01-p115"
title: "第三人的抽签概率：条件概率计算"
type: "normal"
original: "115"
---

$$
\begin{aligned}P(A_3)&=P(A_3\mid A_1\overline A_2)P(\overline A_2\mid A_1)P(A_1)\\&\quad{}+P(A_3\mid\overline A_1A_2)P(A_2\mid\overline A_1)P(\overline A_1)\\&\quad{}+P(A_3\mid\overline A_1\overline A_2)P(\overline A_2\mid\overline A_1)P(\overline A_1)\\&=\frac13\frac34\frac25+\frac13\frac24\frac35+\frac23\frac24\frac35=\frac25.\end{aligned}
$$

:::fragment
:::important
同理，其他人的概率也为 $\frac25$，抽签次序无关。
:::
:::

:::notes
来源：第一章原课件第 115 页。
:::

<!-- slide -->
---
id: "ch01-p116"
title: "波利亚摸球模型"
type: "normal"
original: "116"
---

:::example 例 4
袋中有 $r$ 只红球、$t$ 只白球。每次取出一球，放回并再加入 $a$ 只同色球。求连续 4 次取球为红、红、白、白的概率。
:::

:::fragment
记 $A_i$ 为“第 $i$ 次取到红球”，所求事件为

$$
A_1A_2\overline A_3\overline A_4.
$$
:::

:::notes
来源：第一章原课件第 116 页。
:::

<!-- slide -->
---
id: "ch01-p117"
title: "波利亚模型：逐次相乘"
type: "normal"
original: "117"
---

**解**　由乘法定理，

:::fragment
$$
\begin{aligned}P(A_1A_2\overline A_3\overline A_4)&=P(\overline A_4\mid A_1A_2\overline A_3)P(\overline A_3\mid A_1A_2)\\&\quad{}\times P(A_2\mid A_1)P(A_1)\\&=\frac{t+a}{r+t+3a}\frac{t}{r+t+2a}\frac{r+a}{r+t+a}\frac{r}{r+t}.\end{aligned}
$$
:::

:::fragment
:::note
波利亚模型可用于描述传染病等现象。
:::
:::

:::notes
来源：第一章原课件第 117 页。
:::

<!-- slide -->
---
id: "ch01-p118"
title: "镜片经冲击仍完好的概率"
type: "normal"
original: "118"
---

:::example 例 5
某光学仪器厂制造的透镜，第 1 次落下打破的概率为 $\frac12$；若未破碎，第 2 次落下打破的概率为 $\frac7{10}$；若仍未破碎，第 3 次落下打破的概率为 $\frac9{10}$。求落下 3 次仍未打破的概率。
:::

:::fragment
**解**
:::

:::fragment
$$
P=\left(1-\frac9{10}\right)\left(1-\frac7{10}\right)\left(1-\frac12\right)=\frac3{200}.
$$
:::

:::notes
来源：第一章原课件第 118 页。
:::

<!-- slide -->
---
id: "ch01-p118-1"
title: "透镜落下三次仍未破碎：乘法定理"
type: "normal"
original: "118"
---

**解**　$A_i$ 表示透镜第 $i$ 次落下打破，$i=1,2,3$；$B$ 表示落下 3 次未打破。

:::fragment
$$
B=\overline A_1\overline A_2\overline A_3.
$$
:::

:::fragment
$$
\begin{aligned}P(B)&=P(\overline A_3\mid\overline A_1\overline A_2)P(\overline A_2\mid\overline A_1)P(\overline A_1)\\&=\left(1-\frac9{10}\right)\left(1-\frac7{10}\right)\left(1-\frac12\right)=\frac3{200}.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 118 页。
:::

<!-- slide -->
---
id: "ch01-p119"
title: "样本空间的划分"
type: "normal"
original: "119"
---

:::definition
设 $B_1,\ldots,B_n$ 是事件，若

$$
B_iB_j=\varnothing\quad(i\ne j),\qquad B_1\cup\cdots\cup B_n=S,
$$

则称 $B_1,\ldots,B_n$ 为样本空间 $S$ 的一个**划分**。
:::

:::notes
来源：第一章原课件第 119 页。
:::

<!-- slide -->
---
id: "ch01-p119-1"
title: "样本空间划分的示意图"
type: "normal"
original: "119"
---

![样本空间的划分](images/partition.svg)

:::notes
来源：第一章原课件第 119 页。
:::

<!-- slide -->
---
id: "ch01-p120"
title: "全概率公式"
type: "normal"
original: "120"
---

:::theorem
设 $B_1,\ldots,B_n$ 为 $S$ 的一个划分，且 $P(B_i)>0$。对事件 $A$，

$$
P(A)=\sum_{i=1}^nP(A\mid B_i)P(B_i).
$$
:::



:::notes
来源：第一章原课件第 120 页。
:::

<!-- slide -->
---
id: "ch01-p121"
title: "全概率公式的证明"
type: "normal"
original: "121"
---

**证明**

$$
A=AS=A(B_1\cup\cdots\cup B_n)=AB_1\cup\cdots\cup AB_n.
$$

:::fragment
$AB_1,\ldots,AB_n$ 两两互不相容。
:::

:::fragment
$$
P(A)=\sum_{i=1}^nP(AB_i)=\sum_{i=1}^nP(A\mid B_i)P(B_i).
$$
:::

:::fragment
:::important
化整为零 · 各个击破。
:::
:::

:::notes
来源：第一章原课件第 121 页。
:::

<!-- slide -->
---
id: "ch01-p122"
title: "全概率公式的作用"
type: "normal"
original: "122"
---

:::note
将一个复杂事件的概率计算问题，分解为若干个简单事件的概率计算问题。

最后应用概率的可加性，求出最终结果。
:::

:::notes
来源：第一章原课件第 122 页。
:::

<!-- slide -->
---
id: "ch01-p123"
title: "混合产品的次品率"
type: "normal"
original: "123"
---

:::example 例 6
某批同型号产品，一厂占 30%，二厂占 50%，三厂占 20%。三个厂的次品率分别为 2%、1%、1%。求任取一件为次品的概率。
:::

:::fragment
**解**　$A$：“取到次品”；$B_i$：“取到第 $i$ 厂的产品”，$i=1,2,3$。

$$
B_1\cup B_2\cup B_3=S,\qquad B_iB_j=\varnothing,\quad i,j=1,2,3.
$$
:::

:::notes
来源：第一章原课件第 123 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p124"
title: "按来源分解次品概率"
type: "normal"
original: "124"
---

$$
\begin{aligned}P(B_1)&=.3,\quad P(B_2)=.5,\quad P(B_3)=.2,\\P(A\mid B_1)&=.02,\quad P(A\mid B_2)=.01,\quad P(A\mid B_3)=.01.\end{aligned}
$$

:::fragment
$$
\begin{aligned}P(A)&=P(A\mid B_1)P(B_1)+P(A\mid B_2)P(B_2)\\&\quad{}+P(A\mid B_3)P(B_3)\\&=.02\times.3+.01\times.5+.01\times.2=.013.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 124 页。
:::

<!-- slide -->
---
id: "ch01-p125"
title: "贝叶斯公式"
type: "normal"
original: "125"
---

:::theorem
设 $B_1,\ldots,B_n$ 为 $S$ 的一个划分，$P(A)>0$、$P(B_i)>0$。则

$$
P(B_i\mid A)=\frac{P(A\mid B_i)P(B_i)}{\sum_{j=1}^nP(A\mid B_j)P(B_j)},\qquad i=1,\ldots,n.
$$
:::



:::notes
来源：第一章原课件第 125 页。
:::

<!-- slide -->
---
id: "ch01-p126"
title: "贝叶斯公式的证明"
type: "normal"
original: "126"
---

**证明**

:::fragment
$$
\begin{aligned}P(B_i\mid A)&=\frac{P(B_iA)}{P(A)}\\&=\frac{P(A\mid B_i)P(B_i)}{\sum_{j=1}^nP(A\mid B_j)P(B_j)},\qquad i=1,\ldots,n.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 126 页。
:::

<!-- slide -->
---
id: "ch01-p127"
title: "电子元件：次品率与供应份额"
type: "normal"
original: "127"
---

:::example 例 7 · 问题 1
某电子设备制造厂的元件由三家工厂提供。元件在仓库中均匀混合，无区别标志。

在仓库中随机取一只元件，求它是次品的概率。
:::

:::fragment
$$
\begin{array}{c|c|c}\text{制造厂}&\text{次品率}&\text{提供元件的份额}\\\hline1&.02&.15\\2&.01&.80\\3&.03&.05\end{array}
$$
:::

:::notes
来源：第一章原课件第 127 页。
:::

<!-- slide -->
---
id: "ch01-p128"
title: "电子元件：次品来自哪家工厂？"
type: "normal"
original: "128"
---

:::example 例 7 · 问题 2
已知所取元件为次品，求它由三家工厂生产的概率分别是多少。
:::

:::fragment
**解**　$A$：“取到次品”；$B_i$：“元件由第 $i$ 厂提供”。

$B_1,B_2,B_3$ 是样本空间的一个划分。

$$
P(B_1)=.15,\quad P(B_2)=.80,\quad P(B_3)=.05.
$$
:::

:::notes
来源：第一章原课件第 128 页。
:::

<!-- slide -->
---
id: "ch01-p129"
title: "先求次品率，再求来源"
type: "normal"
original: "129"
---

$$
P(A\mid B_1)=.02,\quad P(A\mid B_2)=.01,\quad P(A\mid B_3)=.03.
$$

:::fragment
**解（1）**　由全概率公式，

$$
P(A)=.02\times.15+.01\times.80+.03\times.05=.0125.
$$
:::

:::fragment
**解（2）**　由贝叶斯公式，

$$
P(B_1\mid A)=\frac{P(A\mid B_1)P(B_1)}{P(A)}=\frac{.02\times.15}{.0125}=.24.
$$
:::

:::notes
来源：第一章原课件第 129 页。
:::

<!-- slide -->
---
id: "ch01-p130"
title: "次品来源的后验概率"
type: "normal"
original: "130"
---

$$
P(B_2\mid A)=\frac{P(A\mid B_2)P(B_2)}{P(A)}=.64.
$$

:::fragment
$$
P(B_3\mid A)=\frac{P(A\mid B_3)P(B_3)}{P(A)}=.12.
$$
:::

:::fragment
:::important
这只次品来自**第 2 家工厂**的可能性最大。
:::
:::

:::notes
来源：第一章原课件第 130 页。
:::

<!-- slide -->
---
id: "ch01-p131"
title: "机器状态：由产品质量反推"
type: "normal"
original: "131"
---

:::example 例 8
以往数据表明：机器调整良好时，产品合格率为 **98%**；机器发生某种故障时，合格率为 **55%**。每天早上机器开动时，机器调整良好的概率为 **95%**。

已知某日早上第 1 件产品是合格品，求机器调整良好的概率。
:::

:::notes
来源：第一章原课件第 131 页。
:::

<!-- slide -->
---
id: "ch01-p132"
title: "由合格品反推机器状态"
type: "normal"
original: "132"
---

**解**　$A$：机器调整良好；$B$：产品合格。

$$
P(A)=.95,\quad P(\overline A)=.05,\quad P(B\mid A)=.98,\quad P(B\mid\overline A)=.55.
$$

:::fragment
$$
P(B)=P(B\mid A)P(A)+P(B\mid\overline A)P(\overline A).
$$
:::

:::fragment
$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}=\frac{.98\times.95}{.98\times.95+.55\times.05}=\frac{.931}{.9585}\approx.9713.
$$
:::

:::fragment
:::important
观察到合格品后，机器状态良好的判断由 95% 更新为约 **97.13%**。
:::
:::

:::notes
来源：第一章原课件第 132 页。
:::

<!-- slide -->
---
id: "ch01-p133"
title: "先验、似然与后验"
type: "normal"
original: "133"
---

$$
\underbrace{P(A\mid B)}_{\text{后验概率}}\propto\underbrace{P(B\mid A)}_{\text{似然函数 likelihood}}\,\underbrace{P(A)}_{\text{先验概率}}.
$$

:::fragment
$$
P(A)=.95,\quad P(\overline A)=.05,\quad P(B\mid A)=.98,\quad P(B\mid\overline A)=.55.
$$
:::

:::notes
来源：第一章原课件第 133 页。
:::

<!-- slide -->
---
id: "ch01-p134"
title: "机器状态：前两件产品均合格"
type: "normal"
original: "134"
---

:::example 例 8 · 衍生题
机器调整良好时，产品合格率为 98%；发生某种故障时，合格率为 55%。早上启动时机器调整良好的先验概率为 95%。

已知早上前两件产品都是合格品，求机器调整良好的概率。
:::

:::notes
来源：第一章原课件第 134 页。
:::

<!-- slide -->
---
id: "ch01-p135"
title: "前两件产品均合格：条件与设定"
type: "normal"
original: "135"
---

**解**　事件 $A$：任取一件产品合格；事件 $B$：机器调整良好。

$$
P(A\mid B)=.98,\quad P(A\mid\overline B)=.55,\quad P(B)=.95,\quad P(\overline B)=.05.
$$

:::fragment
$A_1,A_2$ 分别表示第 1 件、第 2 件合格。

假设机器状态确定时，两件产品的质量相互独立。
:::

:::fragment
$$
P(A_1\cap A_2\mid B)=.98^2=.9604,\quad P(A_1\cap A_2\mid\overline B)=.55^2=.3025.
$$
:::

:::notes
来源：第一章原课件第 135 页。
:::

<!-- slide -->
---
id: "ch01-p135-1"
title: "前两件均合格：应用贝叶斯公式"
type: "normal"
original: "135"
---

$$
P(B\mid A_1\cap A_2)=\frac{P(A_1\cap A_2\mid B)P(B)}{P(A_1\cap A_2\mid B)P(B)+P(A_1\cap A_2\mid\overline B)P(\overline B)}.
$$

:::notes
来源：第一章原课件第 135 页。
:::

<!-- slide -->
---
id: "ch01-p136"
title: "机器状态的第二次概率更新"
type: "normal"
original: "136"
---

$$
\begin{aligned}P(B\mid A_1\cap A_2)&=\frac{.9604\times.95}{.9604\times.95+.3025\times.05}\\&=\frac{.91238}{.91238+.015125}=\frac{.91238}{.927505}\approx.984.\end{aligned}
$$

:::fragment
:::important
前两件产品都是合格品时，机器调整良好的概率约为 **0.984**。
:::
:::

:::notes
来源：第一章原课件第 136 页。
:::

<!-- slide -->
---
id: "ch01-p137"
title: "合格品数量与后验概率"
type: "normal"
original: "137"
---

:::plot
kind: bayes-posterior
prior: 0.95
good: 0.98
bad: 0.55
n: 30
:::

:::notes
来源：第一章原课件第 137 页。
:::

<!-- slide -->
---
id: "ch01-p138"
title: "宿舍评“三好舍友”的概率更新"
type: "normal"
original: "138"
---

:::example 例题
某宿舍有 4 位同学（床位 1、2、3、4），且有且仅有一位被评为“三好舍友”。起初没有其他信息，4 人等可能。

1. 评选前，床位 2 的同学被评为“三好舍友”的概率是多少？
2. 经过打听，得知床位 1 没有被评上。在此信息下，床位 2 的同学被评为“三好舍友”的概率是多少？
:::

:::notes
来源：第一章原课件第 138 页。
:::

<!-- slide -->
---
id: "ch01-p139"
title: "三好舍友：先验与似然"
type: "normal"
original: "139"
---

**解**　$H_i$：“床位 $i$ 被评为三好舍友”；证据 $E$：“床位 1 未被评上”。

:::fragment
$$
P(H_1)=P(H_2)=P(H_3)=P(H_4)=\frac14.
$$
:::

:::fragment
$H_1$ 为真时，证据不可能发生；$H_2,H_3,H_4$ 为真时，证据必然发生。

$$
P(E\mid H_1)=0,\qquad P(E\mid H_2)=P(E\mid H_3)=P(E\mid H_4)=1.
$$
:::

:::notes
来源：第一章原课件第 139 页。
:::

<!-- slide -->
---
id: "ch01-p139-1"
title: "三好舍友：贝叶斯更新"
type: "normal"
original: "139"
---

**先验**　$P(H_2)=\frac14$。

:::fragment
$$
\begin{aligned}P(H_2\mid E)&=\frac{P(E\mid H_2)P(H_2)}{\sum_{i=1}^4P(E\mid H_i)P(H_i)}\\&=\frac{1\cdot\frac14}{0\cdot\frac14+1\cdot\frac14+1\cdot\frac14+1\cdot\frac14}=\frac{1/4}{3/4}=\frac13.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 139 页。
:::

<!-- slide -->
---
id: "ch01-p140"
title: "诊断试验：阳性后患病的概率"
type: "normal"
original: "140"
---

:::example 例 9
以往临床记录中，某种癌症诊断试验满足：

$A$：试验反应为阳性；$C$：被诊断者患有癌症。

$$
P(A\mid C)=.95,\qquad P(\overline A\mid\overline C)=.95.
$$

自然人群的患病概率为 $P(C)=.005$。求 $P(C\mid A)$。
:::

:::fragment
**解**

$$
P(A\mid\overline C)=1-P(\overline A\mid\overline C)=.05,\qquad P(\overline C)=.995.
$$
:::

:::notes
来源：第一章原课件第 140 页。
:::

<!-- slide -->
---
id: "ch01-p141"
title: "诊断试验：应用贝叶斯公式"
type: "normal"
original: "141"
---

$$
P(C\mid A)=\frac{P(A\mid C)P(C)}{P(A\mid C)P(C)+P(A\mid\overline C)P(\overline C)}=.087.
$$

:::fragment
:::important
平均 1000 个具有阳性反应的人中，大约只有 **87 人**患有癌症。
:::
:::

:::notes
来源：第一章原课件第 141 页。
:::

<!-- slide -->
---
id: "ch01-p142"
title: "灵敏度、特异性与筛查结果"
type: "normal"
original: "142"
---

检测性能：灵敏度、特异性均为 95%。

:::fragment
$$
\begin{array}{c|cc}\text{检测结果}\backslash\text{真实状态}&\text{阴性}&\text{阳性}\\\hline\text{阳性}&.05&.95\\\text{阴性}&.95&.05\end{array}
$$
:::

:::notes
来源：第一章原课件第 142 页。
:::

<!-- slide -->
---
id: "ch01-p142-1"
title: "筛查 10000 人：为何假阳性占比很高？"
type: "normal"
original: "142"
---

筛查人群 10000 人，患病率为 0.5%。

:::fragment
$$
\begin{array}{c|cc}\text{检测结果}\backslash\text{真实状态}&\text{阴性}&\text{阳性}\\\hline\text{阳性}&497.5&47.5\\\text{阴性}&9452.5&2.5\end{array}
$$
:::

:::fragment
:::important
阳性者 545 人 = 假阳性 497.5 人 + 真阳性 47.5 人。

假阳性占比约 **91.3%**。未患病者基数巨大，5% 的误报也会累积成大量假阳性。
:::
:::

:::notes
来源：第一章原课件第 142 页。
:::

<!-- slide -->
---
id: "ch01-p143"
title: "条件概率：小结"
type: "summary"
original: "143"
---

$$
P(B\mid A)=\frac{P(AB)}{P(A)}\quad\Longrightarrow\quad P(AB)=P(B\mid A)P(A).
$$

:::fragment
$$
P(A)=\sum_{i=1}^nP(A\mid B_i)P(B_i).
$$
:::

:::fragment
$$
P(B_i\mid A)=\frac{P(A\mid B_i)P(B_i)}{\sum_{j=1}^nP(A\mid B_j)P(B_j)}.
$$
:::

:::notes
来源：第一章原课件第 143 页。
:::

<!-- slide -->
---
id: "ch01-p144"
title: "条件概率与积事件概率的区别"
type: "normal"
original: "144"
---

积事件概率在整个样本空间 $S$ 中计算；条件概率在缩小的样本空间 $S_A$ 中计算。

:::fragment
:::columns
:::column
$$
P(B\mid A)=\frac{\text{AB 中基本事件数}}{\text{S}_A\text{ 中基本事件数}}.
$$
:::
:::column
$$
P(AB)=\frac{\text{AB 中基本事件数}}{\text{S 中基本事件数}}.
$$
:::
:::
:::

:::fragment
一般来说，$P(B\mid A)$ 比 $P(AB)$ 大。
:::

:::notes
来源：第一章原课件第 144 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p145"
title: "Thomas Bayes · 贝叶斯资料"
type: "normal"
original: "145"
---

:::columns
:::column
![Thomas Bayes 肖像](images/bayes.png)
:::
:::column
Born: **1702** in London, England.

Died: **17 Apr. 1761** in Tunbridge Wells, Kent, England.

[原课件中的补充阅读](https://www.jianshu.com/p/4d5e3655269e)
:::
:::

:::notes
来源：第一章原课件第 145 页。
:::

<!-- slide -->
---
id: "ch01-p146"
title: "随堂测试：证据与基础概率"
type: "question"
original: "146"
---

:::example 例
一个男子在某城市的一条街道遭到背后袭击和抢劫，他断言凶犯是黑人。警察在可比较的光照条件下多次重新展现现场情况，发现受害者正确识别袭击者肤色的概率只有 80%。

假定凶犯是本地人；城市人口中 90% 是白人、10% 是黑人，且假定白人和黑人的犯罪率相同。

1. 在男子断言凶犯是黑人的情况下，凶犯确实是黑人的概率多大？
2. 在男子断言凶犯是黑人的情况下，凶犯是白人的概率多大？
:::

:::notes
来源：第一章原课件第 146 页。
:::

<!-- slide -->
---
id: "ch01-p147"
title: "随堂测试：事件与已知条件"
type: "normal"
original: "147"
---

**解**　$A$：袭击者是白人；$\overline A$：袭击者是黑人。

$B$：受害者断言白人；$\overline B$：受害者断言黑人。

:::fragment
$$
P(A)=.9,\quad P(\overline A)=.1,\quad P(B\mid A)=.8,\quad P(\overline B\mid\overline A)=.8.
$$
:::

:::fragment
$$
P(\overline B\mid A)=.2,\qquad P(B\mid\overline A)=.2.
$$
:::

:::notes
来源：第一章原课件第 147 页。
:::

<!-- slide -->
---
id: "ch01-p147-1"
title: "随堂测试：计算两种后验概率"
type: "normal"
original: "147"
---

$$
\begin{aligned}P(\overline B)&=P(\overline B\mid\overline A)P(\overline A)+P(\overline B\mid A)P(A)\\&=.8\times.1+.2\times.9=.08+.18=.26.\end{aligned}
$$

:::fragment
**（1）确实是黑人**

$$
P(\overline A\mid\overline B)=\frac{P(\overline B\mid\overline A)P(\overline A)}{P(\overline B)}=\frac{.08}{.26}=\frac4{13}\approx.3077.
$$
:::

:::fragment
**（2）实际是白人**

$$
P(A\mid\overline B)=1-P(\overline A\mid\overline B)=\frac9{13}\approx.6923.
$$
:::

:::notes
来源：第一章原课件第 147 页。
:::
