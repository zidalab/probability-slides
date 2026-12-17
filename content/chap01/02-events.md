<!-- slide -->
---
id: "ch01-p019"
title: "第二节 · 样本空间与随机事件"
type: "section"
original: "19"
---

:::card 01
样本空间
:::

:::fragment
:::card 02
随机事件
:::
:::

:::fragment
:::card 03
事件的关系与运算
:::
:::

:::notes
来源：第一章原课件第 19 页。
:::

<!-- slide -->
---
id: "ch01-p020"
title: "样本空间与样本点"
type: "normal"
original: "20"
---

每次试验的结果事先未知，但所有可能结果可以事先明确。

:::fragment
:::definition
随机试验 $E$ 的所有可能结果组成的集合，称为 $E$ 的**样本空间**，记为 $S$。

样本空间的元素，即每个可能结果，称为**样本点**。
:::
:::

:::fragment
:::example 例
抛硬币：$S_1=\{H,T\}$，$H$ 表示字面朝上，$T$ 表示花面朝上。
:::
:::

:::notes
来源：第一章原课件第 20 页。
:::

<!-- slide -->
---
id: "ch01-p021"
title: "有限样本空间"
type: "normal"
original: "21"
---

:::example 例
抛掷骰子：$S_2=\{1,2,3,4,5,6\}$。
:::

:::fragment
:::example 例
依次取出 3 件产品，$N$ 表示正品，$D$ 表示次品。

$$
S_3=\{NNN,NND,NDN,DNN,NDD,DDN,DND,DDD\}.
$$
:::
:::

:::notes
来源：第一章原课件第 21 页。
:::

<!-- slide -->
---
id: "ch01-p022"
title: "无限样本空间：人数与气温"
type: "normal"
original: "22"
---

:::example 例
公共汽车站候车人数：

$$
S_4=\{0,1,2,\ldots\}.
$$
:::

:::fragment
:::example 例
深圳 3 月份平均气温：

$$
S_5=\{t\mid T_1<t<T_2\},
$$

$t$ 为平均温度。
:::
:::

:::notes
来源：第一章原课件第 22 页。
:::

<!-- slide -->
---
id: "ch01-p023"
title: "无限样本空间：寿命与呼叫次数"
type: "normal"
original: "23"
---

:::example 例
从一批灯泡中任取一只，测试其寿命（$t$ 为寿命）：

$$
S_6=\{t\mid t\ge0\}.
$$
:::

:::fragment
:::example 例
记录某城市 120 急救电话台一昼夜接到的呼唤次数：

$$
S_7=\{0,1,2,\ldots\}.
$$
:::
:::

:::notes
来源：第一章原课件第 23 页。
:::

<!-- slide -->
---
id: "ch01-p024"
title: "课堂练习：建立样本空间"
type: "question"
original: "24"
---

:::example 练习 1
同时抛掷 3 颗骰子，观察点数之和。
:::

:::fragment
$$
S=\{3,4,5,\ldots,18\}.
$$
:::

:::fragment
:::example 练习 2
生产产品，直到生产出 10 件正品为止，记录总产品数。
:::
:::

:::fragment
$$
S=\{10,11,12,\ldots\}.
$$
:::

:::notes
来源：第一章原课件第 24 页。
:::

<!-- slide -->
---
id: "ch01-p025"
title: "同一试验，不同观察目标"
type: "normal"
original: "25"
---

样本空间随观察目标而改变。

抛掷硬币 3 次：

:::fragment
:::example 例
记录每次字面或花面：

$$
S=\{HHH,HHT,HTH,THH,HTT,THT,TTH,TTT\}.
$$
:::
:::

:::fragment
:::example 例
记录字面朝上的次数：$S=\{0,1,2,3\}$。
:::
:::

:::notes
来源：第一章原课件第 25 页。
:::

<!-- slide -->
---
id: "ch01-p026"
title: "一个模型可以描述不同的试验"
type: "normal"
original: "26"
---

:::note
建立样本空间就是建立数学模型。
:::

:::fragment
$$
S=\{H,T\}.
$$
:::

:::fragment
- 硬币：字面、花面。
- 产品：合格、不合格。
- 服务系统：排队、不排队。
:::

:::notes
来源：第一章原课件第 26 页。
:::

<!-- slide -->
---
id: "ch01-p027"
title: "建立概率模型的第一步"
type: "normal"
original: "27"
---

:::important
分析随机试验的可能结果，**建立样本空间**。
:::

:::notes
来源：第一章原课件第 27 页。
:::

<!-- slide -->
---
id: "ch01-p028"
title: "从样本空间到随机事件"
type: "normal"
original: "28"
---

:::example 例
测试灯泡寿命，以寿命不少于 500 小时作为非次品。

$$
A=\{t\mid t\ge500\}\subseteq S.
$$
:::

:::fragment
:::definition
样本空间 $S$ 的子集称为**随机事件**。

当且仅当子集 $A$ 中的样本点出现时，称事件 $A$ 发生。
:::
:::

:::notes
来源：第一章原课件第 28 页。
:::

<!-- slide -->
---
id: "ch01-p029"
title: "随机事件的集合表示"
type: "normal"
original: "29"
---

:::definition
随机事件是样本空间的子集。
:::

:::fragment
:::example 例
抛掷一颗骰子，$S=\{1,2,3,4,5,6\}$。

- 出现点数不超过 4：$\{1,2,3,4\}$。
- 出现偶数点：$\{2,4,6\}$。
:::
:::

:::notes
来源：第一章原课件第 29 页。
:::

<!-- slide -->
---
id: "ch01-p030"
title: "基本事件、必然事件与不可能事件"
type: "normal"
original: "30"
---

:::definition
只含一个样本点的事件称为**基本事件**。
:::

:::fragment
:::columns
:::column
:::example 例
骰子点数不超过 6：必然事件，用 $S$ 表示。
:::
:::
:::column
:::example 例
骰子点数超过 6：不可能事件，用 $\varnothing$ 表示。
:::
:::
:::
:::

:::fragment
:::note
$S$ 与 $\varnothing$ 互为对立事件。
:::
:::

:::notes
来源：第一章原课件第 30 页。
:::

<!-- slide -->
---
id: "ch01-p031"
title: "事件的记号"
type: "normal"
original: "31"
---

通常用大写字母 $A,B,C,\ldots$ 表示事件。

:::fragment
:::example 例
抛掷骰子：

$A$：点数不超过 4；$B$：点数为奇数。

$$
A=\{1,2,3,4\},\qquad B=\{1,3,5\}.
$$
:::
:::

:::notes
来源：第一章原课件第 31 页。
:::

<!-- slide -->
---
id: "ch01-p032"
title: "随机试验、样本空间与事件"
type: "normal"
original: "32"
---

:::important
随机试验 → 样本空间 → 子集（随机事件）。
:::

:::fragment
- 基本事件。
- 复合事件。
- 必然事件。
- 不可能事件。
:::

:::fragment
:::note
必然事件与不可能事件互为对立事件。
:::
:::

:::notes
来源：第一章原课件第 32 页。
:::

<!-- slide -->
---
id: "ch01-p033"
title: "事件的包含关系"
type: "normal"
original: "33"
---

:::columns
:::column
:::definition
若 $A$ 发生必然导致 $B$ 发生，称 $B$ 包含 $A$。

$$
B\supset A\quad\text{或}\quad A\subset B.
$$
:::

:::fragment
:::example 例
产品长度不合格，必然导致产品不合格。
:::
:::
:::
:::column
![事件的包含关系](images/sets-containment.svg)
:::
:::

:::notes
来源：第一章原课件第 33 页。
:::

<!-- slide -->
---
id: "ch01-p034"
title: "事件相等与和事件"
type: "normal"
original: "34"
---

:::definition
$A\subset B$ 且 $B\subset A$，称 $A=B$。
:::

:::fragment
:::columns
:::column
:::definition
“$A$ 或 $B$ 发生”的事件称为和事件，记为 $A\cup B$。

产品长度或直径不合格，产品即不合格。
:::
:::
:::column
![和事件 A 并 B](images/sets-union.svg)
:::
:::
:::

:::notes
来源：第一章原课件第 34 页。
:::

<!-- slide -->
---
id: "ch01-p035"
title: "多个事件的和与两个事件的积"
type: "normal"
original: "35"
---

$$
\bigcup_{i=1}^nA_i=A_1\cup\cdots\cup A_n,\qquad\bigcup_{i=1}^{\infty}A_i.
$$

:::fragment
:::definition
“$A$ 与 $B$ 同时发生”的事件称为**积事件**。

$$
A\cap B=A\cdot B=AB.
$$
:::
:::

:::notes
来源：第一章原课件第 35 页。
:::

<!-- slide -->
---
id: "ch01-p036"
title: "积事件的含义"
type: "normal"
original: "36"
---

:::columns
:::column
:::example 例
产品合格，要求**长度与直径都合格**。
:::
:::
:::column
![积事件 A 交 B](images/sets-intersection.svg)
:::
:::

:::notes
来源：第一章原课件第 36 页。
:::

<!-- slide -->
---
id: "ch01-p037"
title: "多个事件的积与运算性质"
type: "normal"
original: "37"
---

$$
\bigcap_{i=1}^nA_i=A_1\cap\cdots\cap A_n,\qquad\bigcap_{i=1}^{\infty}A_i.
$$

:::fragment
:::columns
:::column
$$
\begin{aligned}A\cup A&=A,\\A\cup S&=S,\\A\cup\varnothing&=A.\end{aligned}
$$
:::
:::column
$$
\begin{aligned}A\cap A&=A,\\A\cap S&=A,\\A\cap\varnothing&=\varnothing.\end{aligned}
$$
:::
:::
:::

:::notes
来源：第一章原课件第 37 页。
:::

<!-- slide -->
---
id: "ch01-p038"
title: "可列性"
type: "normal"
original: "38"
---

:::definition
一个集合如果能与自然数集 $\mathbb N=\{1,2,3,\ldots\}$ 建立**一一对应**，就称它是可列的（countable）。
:::

:::fragment
- 有限集：显然可以列出来，例如 $\{a,b,c\}$ 可以对应 $\{1,2,3\}$。
- 无限集：如果也能“排成队”，就叫可数无限。
:::

:::fragment
:::note
“可列”包含两种情况：有限可列、可数无限可列。
:::
:::

:::notes
来源：第一章原课件第 38 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p038-1"
title: "可列无限的直观例子"
type: "normal"
original: "38"
---

- 自然数集 $\{1,2,3,\ldots\}$ 本身就是可数无限。
- 偶数集 $\{2,4,6,\ldots\}$：$n\leftrightarrow2n$。
- 整数集 $\mathbb Z=\{0,\pm1,\pm2,\ldots\}$ 可以“蛇形排列”：

:::fragment
$$
0,1,-1,2,-2,3,-3,\ldots.
$$
:::

:::fragment
这样也能一一对应自然数。
:::

:::notes
来源：第一章原课件第 38 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p038-2"
title: "不可列（不可数）的集合"
type: "normal"
original: "38"
---

- 经典例子：实数集 $\mathbb R$。
- 康托尔证明：$[0,1]$ 区间里的实数无法和自然数建立一一对应关系（“对角线法”）。
- 所以实数集是不可数无限的。

:::fragment
:::note
概率论里要求“可列可加性”，不要求“不可数可加性”；否则整个体系在不可数无穷的场景下会崩溃。
:::
:::

:::notes
来源：第一章原课件第 38 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p039"
title: "差事件"
type: "normal"
original: "39"
---

:::columns
:::column
:::definition
“$A$ 发生而 $B$ 不发生”的事件，记为 $A-B$。
:::

:::fragment
:::example 例
长度合格，而直径不合格。
:::
:::
:::
:::column
![差事件 A 减 B](images/sets-difference.svg)
:::
:::

:::notes
来源：第一章原课件第 39 页。
:::

<!-- slide -->
---
id: "ch01-p040"
title: "互不相容（互斥）事件"
type: "normal"
original: "40"
---

:::definition
如果 $AB=\varnothing$，则称 $A,B$ **互不相容**或**互斥**。
:::

:::fragment
:::example 例
抛硬币时，字面朝上与花面朝上不能同时发生。
:::
:::

:::notes
来源：第一章原课件第 40 页。
:::

<!-- slide -->
---
id: "ch01-p041"
title: "互斥事件的例子"
type: "normal"
original: "41"
---

:::columns
:::column
:::example 例
抛骰子时，“出现 1 点”与“出现 2 点”互斥。
:::
:::
:::column
![互斥事件](images/sets-disjoint.svg)
:::
:::

:::notes
来源：第一章原课件第 41 页。
:::

<!-- slide -->
---
id: "ch01-p042"
title: "对立事件"
type: "normal"
original: "42"
---

:::definition
若 $A\cup B=S$ 且 $AB=\varnothing$，称 $A,B$ 互为**对立事件**。

$A$ 的对立事件记为 $\overline A$。
:::

:::fragment
:::columns
:::column
:::example 例
骰子出现 1 点与不出现 1 点。
:::
:::
:::column
![对立事件](images/sets-complement.svg)
:::
:::
:::

:::notes
来源：第一章原课件第 42 页。
:::

<!-- slide -->
---
id: "ch01-p043"
title: "互斥与对立的关系"
type: "normal"
original: "43"
---

:::columns
:::column
:::note
互斥：$AB=\varnothing$。
:::
:::
:::column
:::note
对立：$AB=\varnothing$ 且 $A\cup B=S$。
:::
:::
:::

:::fragment
:::important
对立事件一定互斥；互斥事件未必对立。
:::
:::

:::notes
来源：第一章原课件第 43 页。
:::

<!-- slide -->
---
id: "ch01-p044"
title: "事件运算的规律"
type: "normal"
original: "44"
---

交换律 · 结合律 · 分配律 · 德摩根律

:::fragment
:::columns
:::column
$$
\begin{aligned}A\cup B&=B\cup A,\\AB&=BA,\\(A\cup B)\cup C&=A\cup(B\cup C),\\(AB)C&=A(BC).\end{aligned}
$$
:::
:::column
$$
\begin{aligned}(A\cup B)C&=AC\cup BC,\\AB\cup C&=(A\cup C)(B\cup C),\\\overline{A\cup B}&=\overline A\,\overline B,\\\overline{AB}&=\overline A\cup\overline B.\end{aligned}
$$
:::
:::
:::

:::notes
来源：第一章原课件第 44 页。
:::

<!-- slide -->
---
id: "ch01-p045"
title: "用事件运算表示随机事件"
type: "question"
original: "45"
---

:::example 例 1
设 $A,B,C$ 是三个事件，用事件运算表示：

1. 只有 $A$ 发生。
2. $A,B$ 发生，而 $C$ 不发生。
3. $A,B,C$ 都发生。
4. 至少有一个发生。
5. 都不发生。
6. 至多有一个发生。
:::

:::notes
来源：第一章原课件第 45 页。
:::

<!-- slide -->
---
id: "ch01-p046"
title: "事件表示：前三个事件"
type: "normal"
original: "46"
---

:::example 例 1 · 继续
7. 至多有两个发生。
8. 至少有两个发生。
9. $A$ 或 $B$ 发生，而 $C$ 不发生。
10. 恰有两个发生。
:::

:::fragment
**解（1）—（3）**

$$
(1)\ A\overline B\overline C,\qquad(2)\ AB\overline C,\qquad(3)\ ABC.
$$
:::

:::notes
来源：第一章原课件第 46 页。
:::

<!-- slide -->
---
id: "ch01-p046-1"
title: "事件表示：至少一个与都不发生"
type: "normal"
original: "46"
---

**解（4）** 至少有一个发生。

:::fragment
$$
A\cup B\cup C.
$$
:::

:::fragment
**解（5）** 都不发生。

$$
\overline A\,\overline B\,\overline C.
$$
:::

:::notes
来源：第一章原课件第 46 页。
:::

<!-- slide -->
---
id: "ch01-p047"
title: "事件表示：至多一个、至多两个"
type: "normal"
original: "47"
---

**解（6）** 至多有一个发生。

:::fragment
$$
\overline A\overline B\overline C\cup A\overline B\overline C\cup\overline AB\overline C\cup\overline A\overline BC.
$$
:::

:::fragment
**解（7）** 至多有两个发生。

$$
\begin{aligned}&\overline A\overline B\overline C\cup A\overline B\overline C\cup\overline AB\overline C\cup\overline A\overline BC\\&\quad{}\cup AB\overline C\cup A\overline BC\cup\overline ABC=\overline{ABC}.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 47 页。
:::

<!-- slide -->
---
id: "ch01-p047-1"
title: "事件表示：至少两个与恰有两个"
type: "normal"
original: "47"
---

**解（8）** 至少有两个发生。

$$
ABC\cup AB\overline C\cup A\overline BC\cup\overline ABC.
$$

:::fragment
**解（9）** $A$ 或 $B$ 发生，而 $C$ 不发生。

$$
(A\cup B)\overline C.
$$
:::

:::fragment
**解（10）** 恰有两个发生。

$$
AB\overline C\cup A\overline BC\cup\overline ABC.
$$
:::

:::notes
来源：第一章原课件第 47 页。
:::

<!-- slide -->
---
id: "ch01-p048"
title: "四件产品的事件表示"
type: "normal"
original: "48"
---

:::example 例 2
从一批产品中取出 4 件，以 $A_i$ 表示“第 $i$ 件是正品”，$i=1,2,3,4$。用事件运算表示：

1. 没有次品。
2. 至少有一个次品。
3. 只有一个次品。
4. 至少有 3 个不是次品。
5. 恰有 3 个次品。
6. 至多有一个次品。
:::

:::notes
来源：第一章原课件第 48 页。
:::

<!-- slide -->
---
id: "ch01-p048-1"
title: "四件产品：没有次品"
type: "normal"
original: "48"
---

**解（1）** 没有次品。

$$
A_1A_2A_3A_4.
$$

:::notes
来源：第一章原课件第 48 页。
:::

<!-- slide -->
---
id: "ch01-p049"
title: "四件产品：至少一个次品"
type: "normal"
original: "49"
---

**解（2）** 至少有一个次品。

:::fragment
$$
\begin{aligned}&A_1A_2A_3\overline{A_4}\cup A_1A_2\overline{A_3}A_4\cup A_1A_2\overline{A_3}\overline{A_4}\\&\quad{}\cup A_1\overline{A_2}A_3A_4\cup A_1\overline{A_2}A_3\overline{A_4}\cup A_1\overline{A_2}\overline{A_3}A_4\\&\quad{}\cup A_1\overline{A_2}\overline{A_3}\overline{A_4}\cup \overline{A_1}A_2A_3A_4\cup \overline{A_1}A_2A_3\overline{A_4}\\&\quad{}\cup \overline{A_1}A_2\overline{A_3}A_4\cup \overline{A_1}A_2\overline{A_3}\overline{A_4}\cup \overline{A_1}\overline{A_2}A_3A_4\\&\quad{}\cup \overline{A_1}\overline{A_2}A_3\overline{A_4}\cup \overline{A_1}\overline{A_2}\overline{A_3}A_4\cup \overline{A_1}\overline{A_2}\overline{A_3}\overline{A_4}\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 49 页。
:::

<!-- slide -->
---
id: "ch01-p049-1"
title: "四件产品：对立事件与只有一个次品"
type: "normal"
original: "49"
---

$$
\overline{A_1A_2A_3A_4}.
$$

:::fragment
**解（3）** 只有一个次品。

$$
\begin{aligned}&\overline A_1A_2A_3A_4\cup A_1\overline A_2A_3A_4\\&\quad{}\cup A_1A_2\overline A_3A_4\cup A_1A_2A_3\overline A_4.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 49 页。
:::

<!-- slide -->
---
id: "ch01-p049-2"
title: "四件产品：至少三个不是次品"
type: "normal"
original: "49"
---

**解（4）**

$$
\begin{aligned}&\overline A_1A_2A_3A_4\cup A_1\overline A_2A_3A_4\\&\quad{}\cup A_1A_2\overline A_3A_4\cup A_1A_2A_3\overline A_4\cup A_1A_2A_3A_4.\end{aligned}
$$

:::notes
来源：第一章原课件第 49 页。
:::

<!-- slide -->
---
id: "ch01-p050"
title: "四件产品：恰有三个次品"
type: "normal"
original: "50"
---

**解（5）**

:::fragment
$$
\begin{aligned}&A_1\overline A_2\overline A_3\overline A_4\cup\overline A_1A_2\overline A_3\overline A_4\\&\quad{}\cup\overline A_1\overline A_2A_3\overline A_4\cup\overline A_1\overline A_2\overline A_3A_4.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 50 页。
:::

<!-- slide -->
---
id: "ch01-p050-1"
title: "四件产品：至多一个次品"
type: "normal"
original: "50"
---

**解（6）**

:::fragment
$$
\begin{aligned}&\overline A_1A_2A_3A_4\cup A_1\overline A_2A_3A_4\\&\quad{}\cup A_1A_2\overline A_3A_4\cup A_1A_2A_3\overline A_4\cup A_1A_2A_3A_4.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 50 页。
:::

<!-- slide -->
---
id: "ch01-p051"
title: "样本空间与随机事件：小结"
type: "summary"
original: "51"
---

:::important
随机试验 → 样本空间 → 随机事件。
:::

:::fragment
- 基本事件。
- 复合事件。
- 必然事件。
- 不可能事件。
:::

:::notes
来源：第一章原课件第 51 页。
:::

<!-- slide -->
---
id: "ch01-p052"
title: "概率论与集合论的对应关系"
type: "normal"
original: "52"
---

$$
\begin{array}{c|l|l}\text{记号}&\text{概率论}&\text{集合论}\\\hline S&\text{样本空间、必然事件}&\text{空间}\\\varnothing&\text{不可能事件}&\text{空集}\\e&\text{基本事件}&\text{元素}\\A&\text{随机事件}&\text{子集}\\\overline A&\text{对立事件}&\text{补集}\\A\subset B&\text{A 发生必然导致 B 发生}&\text{子集}\\A=B&\text{相等事件}&\text{相等集合}\end{array}
$$

:::notes
来源：第一章原课件第 52 页。
:::

<!-- slide -->
---
id: "ch01-p053"
title: "事件运算与集合运算"
type: "normal"
original: "53"
---

$$
\begin{array}{c|l|l}\text{记号}&\text{概率论}&\text{集合论}\\\hline A\cup B&\text{和事件}&\text{并集}\\AB&\text{积事件}&\text{交集}\\A-B&\text{差事件}&\text{差集}\\AB=\varnothing&\text{互不相容}&\text{没有相同的元素}\end{array}
$$

:::notes
来源：第一章原课件第 53 页。
:::
