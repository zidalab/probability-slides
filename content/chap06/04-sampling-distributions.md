<!-- slide -->
---
id: "ch06-p050"
title: "抽样分布"
type: "normal"
original: "50"
---

:::definition
**统计量的分布称为抽样分布**。
:::

:::fragment
:::note
**核心结论预告（正态总体 $N(\mu,\sigma^2)$ 的三个基本定理，6.5 节详述）**：设 $\overline X, S^2$ 为容量 $n$ 的样本均值与样本方差，则

1. **定理一**：$\overline X\sim N\!\left(\mu,\dfrac{\sigma^2}{n}\right)$；
2. **定理二**：$\dfrac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1)$，且 $\overline X$ 与 $S^2$ 相互独立；
3. **定理三**：$\dfrac{\overline X-\mu}{S/\sqrt{n}}\sim t(n-1)$。
:::
:::



:::notes
来源：第六章原课件第 50 页。
:::

<!-- slide -->
---
id: "ch06-p050-1"
title: "为什么要学习抽样分布？"
type: "normal"
original: "50"
---

:::note
实际问题中总体参数（如 $\mu,\sigma^2$）往往**未知**，我们只能通过样本计算统计量（如 $\bar{X},S^2$）。每次重新抽样，统计量都会随机波动；**抽样分布**刻画了这种波动规律，是连接“样本数据”与“总体推断”的桥梁。
:::

:::fragment
### 抽样分布的三大核心应用（第 7 章统计推断的基石）

1. **区间估计**：不仅给出一个估计值，还给出总体参数的可靠范围（置信区间）。
2. **假设检验**：区分观测到的差异是“真实变化”还是“正常随机波动”。
3. **样本量规划**：在抽样前算清“至少抽多少个样本”才能兼顾精度与成本。
:::

:::notes
补充宏观引导页：在进入三大抽样分布具体推导前，说明学习抽样分布的实际意义。
:::

<!-- slide -->
---
id: "ch06-p050-2"
title: "应用一：区间估计"
type: "normal"
original: "50"
---

**核心思想**：点估计（如 $\bar{x}$）只是单个数字，无法反映误差大小；利用统计量的抽样分布，可构造包含未知总体参数的**置信区间**。

:::example 例（袋装坚果净含量抽检）
已知某生产线包装重量标准差 $\sigma=5\text{ g}$。随机抽检 $n=25$ 袋，测得样本均值 $\bar{x}=102\text{ g}$。如何估计整批产品的平均净含量 $\mu$？
:::

:::fragment
**抽样分布给出的答案**：
由 $\bar{X}\sim N(\mu,\,\sigma^2/n)=N(\mu,\,1^2)$，约 $95\%$ 的样本均值落在 $\mu\pm 1.96$ 内。
因此总体均值 $\mu$ 的 $95\%$ 置信区间为：

$$
[102-1.96,\;102+1.96]=[100.04,\;103.96]\text{ g}.
$$
:::

:::notes
补充应用实例一：区间估计。用简单的净含量抽检例子说明如何从抽样分布得到置信区间。
:::

<!-- slide -->
---
id: "ch06-p050-3"
title: "应用二：假设检验"
type: "normal"
original: "50"
---

**核心思想**：当样本指标偏离标准值时，利用抽样分布计算“纯粹由随机波动导致该偏离”的概率，从而判断变化是否显著。

:::example 例（新版 App 页面 A/B 测试）
原版页面平均停留时长 $\mu_0=30\text{ s}$（$\sigma=6\text{ s}$）。新版上线后随机抽取 $n=36$ 名用户，测得平均停留时长 $\bar{x}=33\text{ s}$。新版真的变好了吗？
:::

:::fragment
**抽样分布给出的答案**：
假设新版毫无效果（$\mu=30$），则 $\bar{X}\sim N(30,\,6^2/36)=N(30,\,1^2)$。此时出现 $\bar{X}\ge 33$ 的概率仅

$$
P(\bar{X}\ge 33)=P(Z\ge 3)\approx 0.13\%.
$$

极小概率事件竟发生了，故有充分理由认为**新版确实提升了停留时长**。
:::

:::notes
补充应用实例二：假设检验。用 A/B 测试例子直观解释“小概率反证”与抽样分布的关系。
:::

<!-- slide -->
---
id: "ch06-p050-4"
title: "应用三：样本量规划"
type: "normal"
original: "50"
---

**核心思想**：在调查或试验开始前，利用抽样分布的标准差 $\sigma/\sqrt{n}$，反推出满足精度要求所需的**最小样本容量 $n$**。

:::example 例（课程满意度问卷调查）
想估算全校学生对某门课的满意度均值（已知评分标准差 $\sigma\approx 10$ 分），要求在 $95\%$ 置信水平下，抽样误差不超过 $2$ 分。至少需要调查多少人？
:::

:::fragment
**抽样分布给出的答案**：
由 $\bar{X}$ 的抽样分布，误差半径为 $1.96\cdot\dfrac{\sigma}{\sqrt{n}}\le 2$，代入 $\sigma=10$ 得：

$$
\sqrt{n}\ge\frac{1.96\times 10}{2}=9.8 \implies n\ge 96.04.
$$

因此只需调查 **$97$ 人**即可达标，不必盲目抽查几千人，兼顾了精度与成本。
:::

:::notes
补充应用实例三：样本量规划。说明抽样分布如何在试验设计阶段指导样本量确定。
:::

<!-- slide -->
---
id: "ch06-p051"
title: "卡方分布"
type: "normal"
original: "51"
---
:::fragment
:::definition
设 $X_1,\ldots,X_n$ 是来自总体 $N(0,1)$ 的样本，则称统计量

$$
\chi^2=X_1^2+X_2^2+\cdots+X_n^2
$$

服从**自由度为 $n$ 的 $\chi^2$ 分布**，记为 $\chi^2\sim\chi^2(n)$。
:::
:::

:::fragment
:::note
自由度是指上式右端包含的独立变量的个数。
:::
:::

<!-- slide -->
---
id: "ch06-p051-1"
title: "卡方分布的概率密度"
type: "normal"
original: "51"
---

$$
f(y)=\begin{cases}\dfrac1{2^{n/2}\Gamma(n/2)}y^{n/2-1}e^{-y/2},&y>0,\\0,&\text{其他}.\end{cases}
$$

:::fragment
**证明**　$\chi^2(1)$ 分布即为 $\Gamma(1/2,2)$ 分布。

因为 $X_i\sim N(0,1)$，由定义 $X_i^2\sim\chi^2(1)$，即

$$
X_i^2\sim\Gamma\!\left(\frac12,2\right),\quad i=1,2,\ldots,n.
$$
:::

:::notes
来源：第六章原课件第 51 页。
:::

<!-- slide -->
---
id: "ch06-p052"
title: "卡方密度：可加性与曲线"
type: "normal"
original: "52"
---

$X_1,\ldots,X_n$ 相互独立，所以 $X_1^2,\ldots,X_n^2$ 也相互独立。根据 $\Gamma$ 分布的可加性知

$$
\chi^2=\sum_{i=1}^nX_i^2\sim\Gamma\!\left(\frac n2,2\right).
$$

:::fragment
:::plot
{
  "kind": "chi-square",
  "series": [
    1,
    2,
    4,
    6,
    11
  ],
  "x": [
    0,
    14
  ],
  "maxY": 0.46
}
:::
:::

:::notes
来源：第六章原课件第 52 页。
:::

<!-- slide -->
---
id: "ch06-p053"
title: "卡方分布的可加性"
type: "normal"
original: "53"
---

:::theorem 性质 1
设 $\chi_1^2\sim\chi^2(n_1)$、$\chi_2^2\sim\chi^2(n_2)$，并且 $\chi_1^2,\chi_2^2$ 独立，则

$$
\chi_1^2+\chi_2^2\sim\chi^2(n_1+n_2).
$$
:::

:::fragment
:::note
此性质可以推广到多个随机变量：设 $\chi_i^2\sim\chi^2(n_i)$（$i=1,\ldots,m$）相互独立，则

$$
\sum_{i=1}^m\chi_i^2\sim\chi^2(n_1+n_2+\cdots+n_m).
$$
:::
:::

:::notes
来源：第六章原课件第 53 页。
:::

<!-- slide -->
---
id: "ch06-p054"
title: "卡方分布的数学期望和方差"
type: "normal"
original: "54"
---

:::theorem 性质 2
若 $\chi^2\sim\chi^2(n)$，则

$$
E(\chi^2)=n,\qquad D(\chi^2)=2n.
$$
:::

:::fragment
**证明**　因为 $X_i\sim N(0,1)$，所以

$$
E(X_i^2)=D(X_i)=1,
$$

$$
D(X_i^2)=E(X_i^4)-[E(X_i^2)]^2=3-2=1,\quad i=1,\ldots,n.
$$
:::

:::notes
来源：第六章原课件第 54 页。

原课件存在疑似笔误或数据问题，本次按原稿保留；核对项见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p054-1"
title: "卡方分布的期望和方差：求和"
type: "normal"
original: "54"
---

故有

:::fragment
$$
E(\chi^2)=E\!\left(\sum_{i=1}^nX_i^2\right)=\sum_{i=1}^nE(X_i^2)=n,
$$
:::

:::fragment
$$
D(\chi^2)=D\!\left(\sum_{i=1}^nX_i^2\right)=\sum_{i=1}^nD(X_i^2)=2n.
$$
:::

:::notes
来源：第六章原课件第 54 页。

原课件存在疑似笔误或数据问题，本次按原稿保留；核对项见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p055"
title: "卡方分布的上 α 分位点"
type: "normal"
original: "55"
---

:::definition
对于给定的 $0<\alpha<1$，称满足条件

$$
P\{\chi^2>\chi_\alpha^2(n)\}=\int_{\chi_\alpha^2(n)}^\infty f(y)\,\mathrm dy=\alpha
$$

的点 $\chi_\alpha^2(n)$ 为 $\chi^2(n)$ 分布的**上 $\alpha$ 分位点**。
:::

:::fragment
对于不同的 $\alpha,n$，可以通过查表求得上分位点的值。
:::

:::notes
来源：第六章原课件第 55 页。
:::

<!-- slide -->
---
id: "ch06-p055-1"
title: "卡方分布：上侧尾部示意"
type: "normal"
original: "55"
---

:::plot
{
  "kind": "chi-square",
  "series": [
    4
  ],
  "x": [
    0,
    14
  ],
  "shade": [
    6,
    14
  ],
  "title": "上侧尾部示意：阴影面积 α"
}
:::

$$
P\{\chi^2>\chi_\alpha^2(n)\}=\alpha.
$$

:::notes
来源：第六章原课件第 55 页。

分位点曲线为上侧尾部示意，参数记录在 Markdown plot 块中；阴影不对应例题查表值。
:::

<!-- slide -->
---
id: "ch06-p056"
title: "标准正态分布的上分位点"
type: "normal"
original: "56"
---

:::example 例 1
设 $X\sim N(0,1)$，上 $\alpha$ 分位点 $z_\alpha$ 满足

$$
P\{X>z_\alpha\}=\frac1{\sqrt{2\pi}}\int_{z_\alpha}^{+\infty}e^{-x^2/2}\,\mathrm dx=\alpha.
$$
:::

:::fragment
求 $z_\alpha$ 的值，可通过查表完成。

$$
z_{0.05}=1.645,\qquad z_{0.025}=1.96.
$$

[附表 1-1](#/ch06-p083) · [附表 1-2](#/ch06-p084)
:::

:::fragment
根据正态分布的对称性知

$$
z_{1-\alpha}=-z_\alpha.
$$
:::

:::notes
来源：第六章原课件第 56 页。
:::

<!-- slide -->
---
id: "ch06-p056-1"
title: "标准正态分布：上侧分位点"
type: "normal"
original: "56"
---

:::plot
{
  "kind": "normal",
  "series": [
    [
      0,
      1
    ]
  ],
  "x": [
    -4,
    4
  ],
  "shade": [
    1.645,
    4
  ],
  "labelSize": 36
}
:::

$$
z_{0.05}=1.645,\qquad P\{X>z_{0.05}\}=0.05.
$$

:::notes
来源：第六章原课件第 56 页。
:::

<!-- slide -->
---
id: "ch06-p057"
title: "卡方分布：查表求分位点"
type: "normal"
original: "57"
---

:::example 例 2
设 $Z\sim\chi^2(n)$，上 $\alpha$ 分位点满足

$$
P\{Z>\chi_\alpha^2(n)\}=\int_{\chi_\alpha^2(n)}^{+\infty}\chi^2(y;n)\,\mathrm dy=\alpha.
$$
:::

:::fragment
$$
\chi_{0.025}^2(8)=17.535,\quad\chi_{0.975}^2(10)=3.247,\quad\chi_{0.1}^2(25)=34.382.
$$

[附表 2-1](#/ch06-p085) · [附表 2-2](#/ch06-p086) · [附表 2-3](#/ch06-p087)
:::

:::fragment
课本附表 5 只详列到 $n=40$ 为止。
:::

:::notes
来源：第六章原课件第 57 页。

原演示链接指向未提供的外部 EXE，未随本 HTML 打包。详见 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p057-1"
title: "卡方分布：三个查表实例的曲线"
type: "normal"
original: "57"
---

:::plot
{
  "kind": "chi-square",
  "series": [
    8,
    10,
    25
  ],
  "x": [
    0,
    40
  ],
  "quantiles": [
    17.535,
    3.247,
    34.382
  ]
}
:::

$$
\chi_{0.025}^2(8)=17.535,\quad\chi_{0.975}^2(10)=3.247,\quad\chi_{0.1}^2(25)=34.382.
$$

:::notes
来源：第六章原课件第 57 页。

原演示链接指向未提供的外部 EXE，未随本 HTML 打包。详见 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p058"
title: "t 分布：定义与概率密度"
type: "normal"
original: "58"
---

:::definition
设 $X\sim N(0,1)$、$Y\sim\chi^2(n)$，且 $X,Y$ 独立，则称随机变量

$$
t=\frac X{\sqrt{Y/n}}
$$

服从自由度为 $n$ 的 **$t$ 分布**，记为 $t\sim t(n)$。

$t$ 分布又称学生氏（Student）分布。
:::

:::fragment
[学生氏资料](#/ch06-p093)
:::

:::notes
来源：第六章原课件第 58 页。

原演示链接指向未提供的外部 EXE，未随本 HTML 打包。详见 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p058-1"
title: "t 分布的概率密度"
type: "normal"
original: "58"
---

$$
h(t)=\frac{\Gamma((n+1)/2)}{\sqrt{\pi n}\,\Gamma(n/2)}\left(1+\frac{t^2}{n}\right)^{-(n+1)/2},\quad-\infty<t<+\infty.
$$

[查看密度曲线](#/ch06-p059)

:::notes
来源：第六章原课件第 58 页。

原演示链接指向未提供的外部 EXE，未随本 HTML 打包。详见 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p059"
title: "t 分布与标准正态分布"
type: "normal"
original: "59"
---

图形关于 $t=0$ 对称。当 $n$ 充分大时，其图形类似于标准正态变量概率密度的图形。

:::fragment
:::plot
{
  "kind": "student-t",
  "series": [
    2,
    9,
    25
  ],
  "x": [
    -4,
    4
  ],
  "normal": true
}
:::
:::

:::notes
来源：第六章原课件第 59 页。
:::

<!-- slide -->
---
id: "ch06-p059-1"
title: "t 分布的极限"
type: "normal"
original: "59"
---

$$
\lim_{n\to\infty}h(t)=\frac1{\sqrt{2\pi}}e^{-t^2/2}.
$$

:::fragment
:::note
当 $n$ 足够大时，$t$ 分布近似于 $N(0,1)$ 分布；对于较小的 $n$，两者相差很大。
:::
:::

:::notes
来源：第六章原课件第 59 页。
:::

<!-- slide -->
---
id: "ch06-p060"
title: "t 分布的上 α 分位点"
type: "normal"
original: "60"
---

:::definition
对于给定的 $0<\alpha<1$，称满足条件

$$
P\{t>t_\alpha(n)\}=\int_{t_\alpha(n)}^\infty h(t)\,\mathrm dt=\alpha
$$

的点 $t_\alpha(n)$ 为 $t(n)$ 分布的**上 $\alpha$ 分位点**，可以通过查表求值。
:::

:::fragment
由分布的对称性知

$$
t_{1-\alpha}(n)=-t_\alpha(n).
$$
:::

:::fragment
当 $n>45$ 时，$t_\alpha(n)\approx z_\alpha$。
:::

:::notes
来源：第六章原课件第 60 页。
:::

<!-- slide -->
---
id: "ch06-p060-1"
title: "t 分布：上侧尾部示意"
type: "normal"
original: "60"
---

:::plot
{
  "kind": "student-t",
  "series": [
    9
  ],
  "x": [
    -4,
    4
  ],
  "shade": [
    1.5,
    4
  ],
  "title": "上侧尾部示意：阴影面积 α"
}
:::

$$
P\{t>t_\alpha(n)\}=\alpha.
$$

:::notes
来源：第六章原课件第 60 页。

分位点曲线为上侧尾部示意，参数记录在 Markdown plot 块中；阴影不对应例题查表值。
:::

<!-- slide -->
---
id: "ch06-p061"
title: "t 分布：查表求分位点"
type: "normal"
original: "61"
---

:::example 例 3
设 $T\sim t(n)$，上 $\alpha$ 分位点满足

$$
P\{T>t_\alpha(n)\}=\int_{t_\alpha(n)}^{+\infty}t(y;n)\,\mathrm dy=\alpha.
$$
:::

:::fragment
求 $t_\alpha(n)$ 的值，可通过查表完成。

$$
t_{0.05}(10)=1.8125,\qquad t_{0.025}(15)=2.1315.
$$

[附表 3-1](#/ch06-p088) · [附表 3-2](#/ch06-p089)
:::

:::notes
来源：第六章原课件第 61 页。
:::

<!-- slide -->
---
id: "ch06-p061-1"
title: "t 分布：查表实例的曲线"
type: "normal"
original: "61"
---

:::plot
{
  "kind": "student-t",
  "series": [
    10,
    15
  ],
  "x": [
    -4,
    4
  ],
  "quantiles": [
    1.8125,
    2.1315
  ]
}
:::

$$
t_{0.05}(10)=1.8125,\qquad t_{0.025}(15)=2.1315.
$$

:::notes
来源：第六章原课件第 61 页。
:::

<!-- slide -->
---
id: "ch06-p062"
title: "F 分布的定义"
type: "normal"
original: "62"
---

:::definition
设 $U\sim\chi^2(n_1)$、$V\sim\chi^2(n_2)$，且 $U,V$ 独立，则称随机变量

$$
F=\frac{U/n_1}{V/n_2}
$$

服从自由度为 $(n_1,n_2)$ 的 **$F$ 分布**，记为 $F\sim F(n_1,n_2)$。
:::

:::notes
来源：第六章原课件第 62 页。
:::

<!-- slide -->
---
id: "ch06-p063"
title: "F 分布的概率密度"
type: "normal"
original: "63"
---

$$
\psi(y)=\begin{cases}\dfrac{\Gamma((n_1+n_2)/2)(n_1/n_2)^{n_1/2}y^{n_1/2-1}}{\Gamma(n_1/2)\Gamma(n_2/2)[1+n_1y/n_2]^{(n_1+n_2)/2}},&y>0,\\0,&\text{其他}.\end{cases}
$$

:::notes
来源：第六章原课件第 63 页。
:::

<!-- slide -->
---
id: "ch06-p064"
title: "F 分布的曲线与倒数性质"
type: "normal"
original: "64"
---

:::plot
{
  "kind": "f-distribution",
  "series": [
    [
      10,
      40
    ],
    [
      1,
      1
    ]
  ],
  "x": [
    0,
    4
  ],
  "maxY": 1
}
:::

:::fragment
:::theorem
根据定义，若 $F\sim F(n_1,n_2)$，则

$$
\frac1F\sim F(n_2,n_1).
$$
:::
:::

:::notes
来源：第六章原课件第 64 页。
:::

<!-- slide -->
---
id: "ch06-p064-1"
title: "F 分布的上 α 分位点"
type: "normal"
original: "64"
---

:::definition
对于给定的 $0<\alpha<1$，称满足条件

$$
P\{F>F_\alpha(n_1,n_2)\}=\int_{F_\alpha(n_1,n_2)}^{+\infty}\psi(y)\,\mathrm dy=\alpha
$$

的点 $F_\alpha(n_1,n_2)$ 为 $F(n_1,n_2)$ 分布的**上 $\alpha$ 分位点**。
:::

:::notes
来源：第六章原课件第 64 页。
:::

<!-- slide -->
---
id: "ch06-p065"
title: "F 分布：查表求分位点"
type: "normal"
original: "65"
---

:::example 例 4
$F(n_1,n_2)$ 分布的上 $\alpha$ 分位点满足

$$
P\{F>F_\alpha(n_1,n_2)\}=\int_{F_\alpha(n_1,n_2)}^{+\infty}\psi(y)\,\mathrm dy=\alpha.
$$
:::

:::fragment
求 $F_\alpha(n_1,n_2)$ 的值，可通过查表完成。

$$
F_{0.025}(7,8)=4.90,\qquad F_{0.05}(14,30)=2.31.
$$

[附表 4-1](#/ch06-p090) · [附表 4-2](#/ch06-p091)
:::

:::notes
来源：第六章原课件第 65 页。
:::

<!-- slide -->
---
id: "ch06-p065-1"
title: "F 分布：两个查表实例的曲线"
type: "normal"
original: "65"
---

:::plot
{
  "kind": "f-distribution",
  "series": [
    [
      7,
      8
    ],
    [
      14,
      30
    ]
  ],
  "x": [
    0,
    6
  ],
  "quantiles": [
    4.9,
    2.31
  ]
}
:::

$$
F_{0.025}(7,8)=4.90,\qquad F_{0.05}(14,30)=2.31.
$$

:::notes
来源：第六章原课件第 65 页。
:::

<!-- slide -->
---
id: "ch06-p066"
title: "F 分布上分位点的性质"
type: "normal"
original: "66"
---

:::theorem
$$
F_{1-\alpha}(n_1,n_2)=\frac1{F_\alpha(n_2,n_1)}.
$$
:::

:::fragment
**证明**　因为 $F\sim F(n_1,n_2)$，所以

$$
\begin{aligned}1-\alpha&=P\{F>F_{1-\alpha}(n_1,n_2)\}\\&=P\!\left\{\frac1F<\frac1{F_{1-\alpha}(n_1,n_2)}\right\}\\&=1-P\!\left\{\frac1F\ge\frac1{F_{1-\alpha}(n_1,n_2)}\right\}\\&=1-P\!\left\{\frac1F>\frac1{F_{1-\alpha}(n_1,n_2)}\right\}.\end{aligned}
$$
:::

:::notes
来源：第六章原课件第 66 页。
:::

<!-- slide -->
---
id: "ch06-p066-1"
title: "F 分位点性质：尾部概率"
type: "normal"
original: "66"
---

$$
P\!\left\{\frac1F>\frac1{F_{1-\alpha}(n_1,n_2)}\right\}=\alpha.
$$

:::notes
来源：第六章原课件第 66 页。
:::

<!-- slide -->
---
id: "ch06-p067"
title: "F 分位点性质：比较与查表"
type: "normal"
original: "67"
---

因为 $1/F\sim F(n_2,n_1)$，所以

$$
P\!\left\{\frac1F>F_\alpha(n_2,n_1)\right\}=\alpha.
$$

:::fragment
比较后得

$$
\frac1{F_{1-\alpha}(n_1,n_2)}=F_\alpha(n_2,n_1),
$$

即

$$
F_{1-\alpha}(n_1,n_2)=\frac1{F_\alpha(n_2,n_1)}.
$$
:::

:::fragment
用来求分布表中未列出的一些上 $\alpha$ 分位点。
:::

:::notes
来源：第六章原课件第 67 页。

原课件存在疑似笔误或数据问题，本次按原稿保留；核对项见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p067-1"
title: "F 分位点性质：例"
type: "normal"
original: "67"
---

:::example 例
$$
F_{0.95}(12,9)=\frac1{F_{0.05}(9,12)}=\frac1{0.28}=0.357.
$$
:::

:::notes
来源：第六章原课件第 67 页。

原课件存在疑似笔误或数据问题，本次按原稿保留；核对项见本章 MIGRATION.md。
:::
