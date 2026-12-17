<!-- slide -->
---
id: "ch01-p148"
title: "第六节 · 独立性"
type: "section"
original: "148"
---

:::card 01
事件的相互独立性
:::

:::fragment
:::card 02
几个重要定理
:::
:::

:::fragment
:::card 03
例题讲解
:::
:::

:::fragment
:::card 04
小结
:::
:::

:::notes
来源：第一章原课件第 148 页。
:::

<!-- slide -->
---
id: "ch01-p149"
title: "有放回摸球：一个独立性的引例"
type: "normal"
original: "149"
---

:::example 例
盒中有 5 个球（3 绿、2 红），每次取出 1 个，有放回地取 2 次。

$A$：第 1 次取到绿球；$B$：第 2 次取到绿球。
:::

:::fragment
$$
P(B\mid A)=P(B).
$$
:::

:::fragment
$A$ 的发生并不影响 $B$ 发生的可能性。

$$
P(B\mid A)=P(B)\quad\Longleftrightarrow\quad P(AB)=P(A)P(B).
$$
:::

:::notes
来源：第一章原课件第 149 页。
:::

<!-- slide -->
---
id: "ch01-p150"
title: "两个事件相互独立的定义"
type: "normal"
original: "150"
---

:::definition
设 $A,B$ 为两个事件，若

$$
P(AB)=P(A)P(B),
$$

则称事件 $A,B$ **相互独立**，简称独立。
:::

:::fragment
:::note
$A$ 的发生与 $B$ 发生的概率无关。
:::
:::

:::notes
来源：第一章原课件第 150 页。
:::

<!-- slide -->
---
id: "ch01-p151"
title: "独立与互斥：请思考"
type: "normal"
original: "151"
---

:::question
两事件相互独立与两事件互斥，有什么关系？
:::

:::fragment
:::columns
:::column
:::note 相互独立
$$
P(AB)=P(A)P(B).
$$
:::
:::
:::column
:::note 互斥
$$
AB=\varnothing.
$$
:::
:::
:::
:::

:::fragment
二者之间没有必然联系。
:::

:::notes
来源：第一章原课件第 151 页。
:::

<!-- slide -->
---
id: "ch01-p151-1"
title: "相互独立，但并不互斥"
type: "normal"
original: "151"
---

:::columns
:::column
![两个半正方形事件的交集占四分之一](images/independent-triangles.svg)
:::
:::column
$$
P(A)=P(B)=\frac12.
$$

:::fragment
$$
P(AB)=\frac14=P(A)P(B).
$$
:::

:::fragment
:::important
两事件相互独立，但不互斥。
:::
:::
:::
:::

:::notes
来源：第一章原课件第 151 页。
:::

<!-- slide -->
---
id: "ch01-p152"
title: "两事件互斥，但不独立"
type: "normal"
original: "152"
---

:::columns
:::column
![两个互斥的半正方形区域](images/disjoint-triangles.svg)
:::
:::column
$$
P(A)=P(B)=\frac12.
$$

:::fragment
$$
P(AB)=0,\qquad P(A)P(B)=\frac14.
$$
:::

:::fragment
:::important
$P(AB)
e P(A)P(B)$，互斥但不独立。
:::
:::
:::
:::

:::notes
来源：第一章原课件第 152 页。
:::

<!-- slide -->
---
id: "ch01-p153"
title: "三个事件两两相互独立"
type: "normal"
original: "153"
---

:::definition
设 $A,B,C$ 是三个事件，如果满足

$$
\begin{cases}P(AB)=P(A)P(B),\\P(BC)=P(B)P(C),\\P(AC)=P(A)P(C).\end{cases}
$$

则称 $A,B,C$ **两两相互独立**。
:::

:::notes
来源：第一章原课件第 153 页。
:::

<!-- slide -->
---
id: "ch01-p154"
title: "三个事件相互独立"
type: "normal"
original: "154"
---

:::definition
设 $A,B,C$ 是三个事件，如果满足

$$
\begin{cases}P(AB)=P(A)P(B),\\P(BC)=P(B)P(C),\\P(AC)=P(A)P(C),\\P(ABC)=P(A)P(B)P(C).\end{cases}
$$

则称 $A,B,C$ **相互独立**。
:::

:::notes
来源：第一章原课件第 154 页。
:::

<!-- slide -->
---
id: "ch01-p155"
title: "n 个事件相互独立"
type: "normal"
original: "155"
---

:::definition
设 $A_1,A_2,\ldots,A_n$ 是 $n$（$n\ge2$）个事件。

对于其中任意 2 个、任意 3 人、……、任意 $n$ 个事件的积事件的概率，都等于各事件概率之积。

则称 $A_1,A_2,\ldots,A_n$ 为**相互独立的事件**。
:::

:::notes
来源：第一章原课件第 155 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p156"
title: "独立与条件概率：定理一"
type: "normal"
original: "156"
---

:::theorem
设 $P(A)>0$。$A,B$ 相互独立，当且仅当 $P(B\mid A)=P(B)$。
:::

:::fragment
**证明**
:::

:::fragment
$$
P(B\mid A)=\frac{P(AB)}{P(A)}=\frac{P(A)P(B)}{P(A)}=P(B).
$$

反之亦然。
:::

:::notes
来源：第一章原课件第 156 页。
:::

<!-- slide -->
---
id: "ch01-p157"
title: "对立事件的独立性：定理二"
type: "normal"
original: "157"
---

:::theorem
若 $A,B$ 相互独立，则 $\overline A$ 与 $B$、$A$ 与 $\overline B$、$\overline A$ 与 $\overline B$ 也相互独立。
:::

:::fragment
**证明**　先证 $A$ 与 $\overline B$ 独立。

$$
A=AB\cup A\overline B,\qquad(AB)(A\overline B)=\varnothing.
$$
:::

:::fragment
$$
P(A)=P(AB)+P(A\overline B)\quad\Longrightarrow\quad P(A\overline B)=P(A)-P(AB).
$$
:::

:::notes
来源：第一章原课件第 157 页。
:::

<!-- slide -->
---
id: "ch01-p158"
title: "定理二的证明：用独立性化简"
type: "normal"
original: "158"
---

由 $A,B$ 相互独立，$P(AB)=P(A)P(B)$。

:::fragment
$$
\begin{aligned}P(A\overline B)&=P(A)-P(A)P(B)\\&=P(A)(1-P(B))=P(A)P(\overline B).\end{aligned}
$$
:::

:::fragment
:::important
$A$ 与 $\overline B$ 相互独立。
:::
:::

:::notes
来源：第一章原课件第 158 页。
:::

<!-- slide -->
---
id: "ch01-p159"
title: "独立性的两个结论"
type: "normal"
original: "159"
---

:::theorem
若 $A_1,\ldots,A_n$（$n\ge2$）相互独立，则其中任意 $k$（$2\le k\le n$）个事件也相互独立。
:::

:::fragment
:::theorem
将相互独立的 $n$ 个事件中任意多个事件换成它们的对立事件，所得 $n$ 个事件仍相互独立。
:::
:::

:::notes
来源：第一章原课件第 159 页。
:::

<!-- slide -->
---
id: "ch01-p160"
title: "射击问题：至少一人击落飞机"
type: "normal"
original: "160"
---

:::example 例 1
每一名机枪射击手击落飞机的概率都是 0.2。10 名射击手同时向一架飞机射击，求击落飞机的概率。
:::

:::fragment
**解**　$A_i$：“第 $i$ 名射手击落飞机”，$i=1,\ldots,10$。

$B$：“飞机被击落”。

$$
B=A_1\cup A_2\cup\cdots\cup A_{10}.
$$
:::

:::notes
来源：第一章原课件第 160 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p161"
title: "至少一次成功：从对立事件计算"
type: "normal"
original: "161"
---

$$
\begin{aligned}P(B)&=P(A_1\cup\cdots\cup A_{10})\\&=1-P(\overline{A_1\cup\cdots\cup A_{10}})\\&=1-P(\overline A_1\overline A_2\cdots\overline A_{10})\\&=1-P(\overline A_1)P(\overline A_2)\cdots P(\overline A_{10})\\&=1-(.8)^{10}=.893.\end{aligned}
$$



:::notes
来源：第一章原课件第 161 页。
:::

<!-- slide -->
---
id: "ch01-p162"
title: "射击问题：击中人数与击落概率"
type: "normal"
original: "162"
---

:::example 例 2
甲、乙、丙三人同时对飞机射击，击中的概率分别为 0.4、0.5、0.7。飞机被一人击中而被击落的概率为 0.2；被两人击中而被击落的概率为 0.6；被三人击中必定被击落。

求飞机被击落的概率。
:::

:::notes
来源：第一章原课件第 162 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p162-1"
title: "用恰有 i 人击中分解事件"
type: "normal"
original: "162"
---

**解**　$A_i$：“有 $i$ 个人击中飞机”；$A,B,C$ 分别表示甲、乙、丙击中飞机，$X$ 表示飞机被击落。

:::fragment
$$
P(A)=.4,\quad P(B)=.5,\quad P(C)=.7.
$$
:::

:::fragment
$$
A_1=A\overline B\overline C\cup\overline AB\overline C\cup\overline A\overline BC.
$$
:::

:::notes
来源：第一章原课件第 162 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p163"
title: "恰有一人击中的概率"
type: "normal"
original: "163"
---

$$
\begin{aligned}P(A_1)&=P(A)P(\overline B)P(\overline C)+P(\overline A)P(B)P(\overline C)\\&\quad{}+P(\overline A)P(\overline B)P(C)\\&=.4\times.5\times.3+.6\times.5\times.3+.6\times.5\times.7\\&=.36.\end{aligned}
$$



:::notes
来源：第一章原课件第 163 页。
:::

<!-- slide -->
---
id: "ch01-p163-1"
title: "恰有两人击中的概率"
type: "normal"
original: "163"
---

$$
A_2=AB\overline C\cup A\overline BC\cup\overline ABC.
$$

:::fragment
$$
\begin{aligned}P(A_2)&=P(A)P(B)P(\overline C)+P(A)P(\overline B)P(C)\\&\quad{}+P(\overline A)P(B)P(C)=.41.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 163 页。
:::

<!-- slide -->
---
id: "ch01-p164"
title: "按击中人数计算击落概率"
type: "normal"
original: "164"
---

$$
P(A_3)=P(ABC)=P(A)P(B)P(C)=.4\times.5\times.7=.14.
$$

:::fragment
由全概率公式：
:::

:::fragment
$$
P=.2\times.36+.6\times.41+1\times.14=.458.
$$
:::

:::notes
来源：第一章原课件第 164 页。
:::

<!-- slide -->
---
id: "ch01-p165"
title: "两次掷骰：分别得到 7 点与 11 点"
type: "normal"
original: "165"
---

:::example 例 4
同时抛掷一对骰子，共抛两次。求两次所得点数分别为 7 与 11 的概率。
:::

:::fragment
**解**　$A_i$：“第 $i$ 次得 7 点”；$B_i$：“第 $i$ 次得 11 点”，$i=1,2$。

所求事件为 $A=A_1B_2\cup B_1A_2$。
:::

:::notes
来源：第一章原课件第 165 页。
:::

<!-- slide -->
---
id: "ch01-p165-1"
title: "分别得到 7 与 11：概率计算"
type: "normal"
original: "165"
---

$$
\begin{aligned}P(A)&=P(A_1B_2)+P(B_1A_2)\\&=P(A_1)P(B_2)+P(B_1)P(A_2)\\&=\frac6{36}\frac2{36}+\frac2{36}\frac6{36}=\frac1{54}.\end{aligned}
$$



:::notes
来源：第一章原课件第 165 页。
:::

<!-- slide -->
---
id: "ch01-p166"
title: "串并联系统的可靠性"
type: "normal"
original: "166"
---

:::example 例 5
一个元件或系统能正常工作的概率称为可靠性。4 个独立工作的元件 1、2、3、4 按先串联再并联方式联结。第 $i$ 个元件的可靠性为 $p_i$，求系统可靠性。
:::

:::notes
来源：第一章原课件第 166 页。
:::

<!-- slide -->
---
id: "ch01-p166-1"
title: "串并联系统的结构"
type: "normal"
original: "166"
---

![上支路元件 1、2 串联，下支路 3、4 串联，两支路并联](images/reliability.svg)

:::notes
来源：第一章原课件第 166 页。
:::

<!-- slide -->
---
id: "ch01-p167"
title: "串并联系统：用事件与独立性计算"
type: "normal"
original: "167"
---

**解**　$A_i$：“第 $i$ 个元件正常工作”；$A$：“系统正常工作”。

$$
A=A_1A_2\cup A_3A_4.
$$

:::fragment
$$
\begin{aligned}P(A)&=P(A_1A_2)+P(A_3A_4)-P(A_1A_2A_3A_4)\\&=P(A_1)P(A_2)+P(A_3)P(A_4)\\&\quad{}-P(A_1)P(A_2)P(A_3)P(A_4)\\&=p_1p_2+p_3p_4-p_1p_2p_3p_4.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 167 页。
:::

<!-- slide -->
---
id: "ch01-p168"
title: "乐器验收：抽样与误判"
type: "normal"
original: "168"
---

:::example 例 6
验收一批 100 件乐器，随机抽 3 件测试，三件的测试相互独立。若至少一件被认为音色不纯，整批拒收。

音色不纯者被查出的概率为 0.95；音色纯者被误认为不纯的概率为 0.01。已知 100 件中恰有 4 件音色不纯。

求这批乐器被接收的概率。
:::

:::notes
来源：第一章原课件第 168 页。
:::

<!-- slide -->
---
id: "ch01-p168-1"
title: "按抽到的音色不纯件数划分"
type: "normal"
original: "168"
---

**解**　$H_i$：“抽取的 3 件中，恰有 $i$ 件音色不纯”，$i=0,1,2,3$。

$H_0,H_1,H_2,H_3$ 是样本空间的一个划分。

$A$：“这批乐器被接收”。



:::notes
来源：第一章原课件第 168 页。
:::

<!-- slide -->
---
id: "ch01-p169"
title: "接收的条件概率"
type: "normal"
original: "169"
---

音色纯者被认为纯的概率为 0.99；音色不纯者被认为纯的概率为 0.05。

三件乐器的测试相互独立。

:::fragment
$$
\begin{aligned}P(A\mid H_0)&=(.99)^3,\\P(A\mid H_1)&=(.99)^2\times.05,\\P(A\mid H_2)&=.99\times(.05)^2,\\P(A\mid H_3)&=(.05)^3.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 169 页。
:::

<!-- slide -->
---
id: "ch01-p170"
title: "抽样结果的概率"
type: "normal"
original: "170"
---

$$
\begin{aligned}P(H_0)&=\frac{\binom{96}3}{\binom{100}3},&P(H_1)&=\frac{\binom41\binom{96}2}{\binom{100}3},\\P(H_2)&=\frac{\binom42\binom{96}1}{\binom{100}3},&P(H_3)&=\frac{\binom43}{\binom{100}3}.\end{aligned}
$$

:::notes
来源：第一章原课件第 170 页。
:::

<!-- slide -->
---
id: "ch01-p170-1"
title: "验收概率：全概率公式"
type: "normal"
original: "170"
---

$$
P(A)=\sum_{i=0}^3P(A\mid H_i)P(H_i).
$$

:::fragment
$$
P(A)=.8574+.0055+0+0=.8629.
$$
:::

:::notes
来源：第一章原课件第 170 页。
:::

<!-- slide -->
---
id: "ch01-p171"
title: "赛制比较：三局二胜与五局三胜"
type: "normal"
original: "171"
---

:::example 例 7
甲、乙进行乒乓球比赛，每局甲胜的概率为 $p$（$p\ge\frac12$），各局胜负相互独立。

对甲而言，采用三局二胜制有利，还是五局三胜制有利？
:::

:::fragment
**解**　三局二胜时，甲最终获胜的情况可能是：

“甲甲”、“乙甲甲”、“甲乙甲”。

由于这三种情况相互独立，于是由独立性得甲最终获胜的概率。
:::

:::notes
来源：第一章原课件第 171 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p172"
title: "两种赛制下的获胜概率"
type: "normal"
original: "172"
---

**三局二胜**

$$
p_1=p^2+2p^2(1-p).
$$

:::fragment
**五局三胜**　至少比赛 3 局，最后一局必须是甲胜，前面甲需胜 2 局。

例如比赛 4 局：“甲乙甲甲”、“乙甲甲甲”、“甲甲乙甲”。

由于这三种情况相互独立，于是由独立性得：
:::

:::fragment
$$
p_2=p^3+\binom32p^3(1-p)+\binom42p^3(1-p)^2.
$$
:::

:::notes
来源：第一章原课件第 172 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p173"
title: "比较两种赛制"
type: "normal"
original: "173"
---

$$
\begin{aligned}p_2-p_1&=p^2(6p^3-15p^2+12p-3)\\&=3p^2(p-1)^2(2p-1).\end{aligned}
$$

:::fragment
:::important
当 $p>\frac12$ 时，$p_2>p_1$，对甲来说，五局三胜制有利。
:::
:::

:::fragment
:::note
当 $p=\frac12$ 时，$p_2=p_1=\frac12$；两种赛制甲最终获胜的概率相同。
:::
:::

:::notes
来源：第一章原课件第 173 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p174"
title: "独立性：小结"
type: "summary"
original: "174"
---

$$
A,B\text{ 独立}\quad\Longleftrightarrow\quad P(AB)=P(A)P(B).
$$

:::fragment
三个事件相互独立，当且仅当

$$
\begin{cases}P(AB)=P(A)P(B),\\P(BC)=P(B)P(C),\\P(AC)=P(A)P(C),\\P(ABC)=P(A)P(B)P(C).\end{cases}
$$
:::

:::notes
来源：第一章原课件第 174 页。
:::

<!-- slide -->
---
id: "ch01-p174-1"
title: "独立性的重要结论"
type: "summary"
original: "174"
---

:::important
$A,B$ 相互独立，当且仅当以下各对事件相互独立：

- $\overline A$ 与 $B$。
- $A$ 与 $\overline B$。
- $\overline A$ 与 $\overline B$。
:::

:::notes
来源：第一章原课件第 174 页。
:::
