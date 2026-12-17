<!-- slide -->
---
id: "ch05-p017"
title: "第二节 · 中心极限定理"
type: "section"
original: "17"
---

:::card 01
独立同分布：定理、含义与骰子演示
:::

:::fragment
:::card 02
不同分布：李雅普诺夫定理
:::
:::

:::fragment
:::card 03
二项分布：定理、证明与正态近似
:::
:::

:::fragment
:::card 04
应用：船舶冲击与保险赔付
:::
:::

:::notes
来源：第五章原课件第 17 页。

这一节研究标准化随机波动的分布。独立同分布是基本情形，李雅普诺夫定理放宽同分布要求，二项分布的正态近似则用于具体计算。
:::

<!-- slide -->
---
id: "ch05-p018"
title: "中心极限定理的背景：微小误差的叠加"
type: "normal"
original: "18"
---

:::example 射击的水平方向偏差
考虑命中点相对靶心在水平方向的**有符号偏差**，把它近似看作多种误差的和：

$$
S_n=X_1+X_2+\cdots+X_n.
$$

例如瞄准、制造、振动和风的扰动。建立模型时，假设这些误差近似独立，且单个因素对总偏差的影响较小。
:::

:::fragment
:::question
当许多独立的小误差叠加时，总偏差的分布如何描述？
:::
:::

:::notes
来源：第五章原课件第 18 页。

有符号的坐标偏差可用加性误差模型描述；命中点到靶心的距离非负，不能直接用同样的正态模型。实际独立性和“小因素”是假设，需要结合场景检查。先讲同分布的基本情形，再用李雅普诺夫定理讨论不同分布。
:::

<!-- slide -->
---
id: "ch05-p019"
title: "定理一：独立同分布的中心极限定理"
type: "normal"
original: "19–20"
---

:::theorem 定理一 · 独立同分布的中心极限定理
设 $X_1,X_2,\ldots$ **相互独立、服从同一分布**，且

$$
E(X_k)=\mu,\qquad 0<D(X_k)=\sigma^2<\infty.
$$

记 $S_n=\sum_{k=1}^nX_k$，其标准化变量为

$$
Y_n=\frac{S_n-n\mu}{\sigma\sqrt n}.
$$

则对任意实数 $x$，有

$$
\boxed{\lim_{n\to\infty}P\{Y_n\le x\}=\Phi(x)},\qquad
\Phi(x)=\int_{-\infty}^{x}\frac{e^{-t^2/2}}{\sqrt{2\pi}}\,\mathrm dt.
$$
:::

:::notes
来源：第五章原课件第 19–20 页。

一次讲清条件、标准化方式与极限结论。nμ 是和的期望，σ√n 是和的标准差。Φ 表示标准正态分布函数。本课程不展开这一一般定理的证明，后面证明二项分布的情形如何由它推出。
:::

<!-- slide -->
---
id: "ch05-p020"
title: "中心极限定理的含义：标准化后近似正态"
type: "normal"
original: "20–21"
---

### 标准化的作用

从和 $S_n$ 中减去期望 $n\mu$，再除以标准差 $\sigma\sqrt n$，得到均值为 0、方差为 1 的 $Y_n$。

:::fragment
:::important 大样本下的近似
$$
\begin{aligned}
Y_n&\approx N(0,1),\\
S_n&\approx N(n\mu,\;n\sigma^2),\\
\overline X_n&\approx N\!\left(\mu,\;\frac{\sigma^2}{n}\right).
\end{aligned}
$$
:::
:::

:::fragment
这里近似的是**分布**。原来的 $X_k$ 可以不服从正态分布；有限 $n$ 时的近似精度取决于原分布和样本量。
:::

:::notes
来源：第五章原课件第 20–21 页。

N 的第二个参数是方差。符号“≈N”是分布近似的简写，不是严格等号。原变量若已服从正态分布，则任意 n 的和都精确服从正态分布；一般情形仅有渐近结论，没有统一的“n 超过某个数就足够”的保证。
:::

<!-- slide -->
---
id: "ch05-p021"
title: "骰子求和：观察分布形状的变化"
type: "normal"
original: "21"
---

:::example 独立投掷公平六面骰子
每次试验同时投掷 $n$ 个骰子，$X_k$ 表示第 $k$ 个骰子的点数，$S_n=\sum_{k=1}^nX_k$ 表示这一组的总点数。

$$
P\{X_k=j\}=\frac16\quad(j=1,\ldots,6),\qquad
\mu=3.5,\quad \sigma^2=\frac{35}{12}.
$$
:::

将整组试验独立重复 $m$ 次，得到 $m$ 个总点数的观测值。

:::fragment
:::question
固定 $m$，分别取 $n=1,2,10,100$，总点数 $S_n$ 的分布有什么变化？
:::
:::

:::notes
来源：第五章原课件第 21 页。

每次试验中的骰子个数为 n，整组试验的重复次数为 m。n=1 时总点数为离散均匀分布，n=2 时呈三角形，n 增加后逐渐呈钟形。固定 n 而增大 m，只让经验直方图更接近该 n 下的真实分布。下一页可交互地分别调节这两个参数。
:::

<!-- slide -->
---
id: "ch05-p021-demo"
title: "骰子求和：互动模拟"
type: "normal"
original: "21（演示）"
---

:::raw
<div class="clt-demo" data-clt-demo role="group" aria-label="骰子求和互动演示" aria-busy="false">
  <div class="clt-demo-intro">一次试验：<b><i>n</i> 个骰子各掷一次</b>；重复 <b><i>m</i> 次</b>，得到 <i>m</i> 个总点数。</div>
  <div class="clt-demo-workbench">
    <div class="clt-demo-controls">
      <div class="clt-demo-field"><label for="clt-dice">骰子个数 <i>n</i></label><input id="clt-dice" data-clt-n type="number" min="1" max="10000" step="1" value="1" aria-label="每次试验的骰子个数 n"><span>个</span></div>
      <input data-clt-n-slider type="range" min="0" max="400" step="1" value="0" aria-label="调整骰子个数 n">
      <div class="clt-demo-presets" aria-label="常用骰子个数"><button type="button" data-clt-preset="1" aria-pressed="true">1</button><button type="button" data-clt-preset="2" aria-pressed="false">2</button><button type="button" data-clt-preset="10" aria-pressed="false">10</button><button type="button" data-clt-preset="100" aria-pressed="false">100</button></div>
      <div class="clt-demo-field"><label for="clt-trials">重复次数 <i>m</i></label><input id="clt-trials" data-clt-m type="number" min="500" max="50000" step="1" value="10000" aria-label="整组试验的重复次数 m"><span>次</span></div>
      <input data-clt-m-slider type="range" min="500" max="50000" step="500" value="10000" aria-label="调整重复试验次数 m">
      <button type="button" class="clt-demo-run" data-clt-run>重新模拟</button>
      <div class="clt-demo-status" data-clt-status role="status" aria-live="polite">正在准备模拟…</div>
      <progress max="1" value="0" aria-label="模拟进度"></progress>
    </div>
    <div class="clt-demo-plot">
      <div class="clt-demo-toolbar">
        <div class="clt-demo-modes" role="group" aria-label="横轴显示方式"><button type="button" data-clt-mode="sum" aria-pressed="true">总点数 S<sub>n</sub></button><button type="button" data-clt-mode="standard" aria-pressed="false">标准化 Z</button></div>
        <div class="clt-demo-legend"><span><i class="clt-demo-bar-key"></i>经验密度</span><span><i class="clt-demo-line-key"></i>理论正态密度</span></div>
      </div>
      <svg class="clt-demo-chart" viewBox="0 0 850 300" role="img" aria-label="总点数的经验密度与理论正态密度"></svg>
      <div class="clt-demo-readout"><span data-clt-theory></span><span data-clt-sample></span></div>
    </div>
  </div>
  <div class="clt-demo-takeaway"><span><b>增大 <i>n</i></b>：改变和的分布，逐渐呈钟形。</span><span><b>增大 <i>m</i></b>：减小直方图的随机起伏。</span></div>
</div>
:::

:::notes
基于用户提供的 clt_web_demo.html 改编。

一次试验独立投掷 n 个公平六面骰子，记录一个 S_n；将整组试验独立重复 m 次。每轮都实际生成 m 组骰子结果，不用正态随机数替代骰子抽样。

先固定 m=10000，比较 n=1、2、10、100；再固定 n=1，增加 m，观察直方图更接近均匀分布而不是正态分布。最后固定较大的 n，增加 m，观察钟形直方图的随机起伏减少。

赭色曲线使用理论均值 3.5n 和理论方差 35n/12，而非样本拟合。切换“标准化 Z”只对同一批数据变换坐标，同时调整密度高度，直方图总面积仍为 1。默认显示总点数，n 可调 1–10000，m 可调 500–50000。
:::

<!-- slide -->
---
id: "ch05-p021-1"
title: "骰子求和：均匀分布与三角形分布"
type: "normal"
original: "21"
---

:::columns
:::column
:::plot
{"kind":"dice-sum","n":1}
:::

$n=1$ 个骰子：六个点数等可能。
:::
:::column
:::fragment
:::plot
{"kind":"dice-sum","n":2}
:::

$n=2$ 个骰子：中间的总点数更常见。
:::
:::
:::

:::notes
来源：第五章原课件第 21 页。

以独立、公平六面骰子为模型，n 表示每组的骰子个数，图中使用精确卷积概率，不涉及模拟重复次数 m。先问一个骰子是否等可能，再问两个骰子总点数为 7 和为 2 的组合数有何不同。
:::

<!-- slide -->
---
id: "ch05-p021-2"
title: "骰子求和：大量叠加后的钟形分布"
type: "normal"
original: "21"
---

:::columns
:::column
:::plot
{"kind":"dice-sum","n":10}
:::
:::
:::column
:::fragment
:::plot
{"kind":"dice-sum","n":100}
:::
:::
:::
:::

:::fragment
:::note
图中仍是整数点上的离散概率；正态分布用于近似整体形状和区间概率。
:::
:::

:::notes
来源：第五章原课件第 21 页。

图中 n=10 和 n=100 指每组的骰子个数；概率来自精确卷积，不涉及重复试验次数 m。不要说有限个骰子的总点数“变成了连续随机变量”。把不同 n 的横轴统一标准化后，才能直接比较其与标准正态分布的接近程度。
:::

<!-- slide -->
---
id: "ch05-p022"
title: "定理二：李雅普诺夫中心极限定理"
type: "normal"
original: "22–23"
---

:::theorem 定理二 · 李雅普诺夫定理
设 $X_k$ **相互独立**，$E(X_k)=\mu_k$，$0<D(X_k)=\sigma_k^2<\infty$。记

$$
B_n^2=\sum_{k=1}^n\sigma_k^2.
$$

:::columns
:::column
### 条件

存在 $\delta>0$，使

$$
\frac{\sum_{k=1}^nE|X_k-\mu_k|^{2+\delta}}{B_n^{2+\delta}}\longrightarrow0.
$$
:::
:::column
### 结论

令

$$
Z_n=\frac{\sum_{k=1}^n(X_k-\mu_k)}{B_n},
$$

则对任意实数 $x$，

$$
P\{Z_n\le x\}\longrightarrow\Phi(x).
$$
:::
:::
:::

:::notes
来源：第五章原课件第 22–23 页。

先交代均值、方差可以各不相同，再同时呈现高阶矩条件与标准化后的结论。δ 是某个固定正数，条件也要求相应的高阶绝对中心矩存在。本课程不展开证明。
:::

<!-- slide -->
---
id: "ch05-p023"
title: "李雅普诺夫定理的意义：允许不同分布"
type: "normal"
original: "23–24"
---

### 每个因素可以有不同的分布

各 $X_k$ 的均值和方差可以不同；总和的中心与波动尺度分别是

$$
E(S_n)=\sum_{k=1}^n\mu_k,\qquad D(S_n)=B_n^2.
$$

:::fragment
### 需要控制单个因素的影响

李雅普诺夫条件通过高阶绝对中心矩控制大偏差，用于排除少数因素主导总波动的情形。
:::

:::fragment
:::example 回到射击偏差
若不同来源的微小误差满足独立性及上述条件，大量误差的总和就可用正态分布近似。
:::
:::

:::notes
来源：第五章原课件第 23–24 页。

独立性本身不够，还必须检查定理条件。李雅普诺夫条件是充分条件，不是必要条件；独立同分布、只有有限方差时的一般中心极限定理，也不要求额外高阶矩存在。
:::

<!-- slide -->
---
id: "ch05-p025"
title: "定理三：棣莫佛—拉普拉斯定理"
type: "normal"
original: "25"
---

:::theorem 定理三 · 二项分布的中心极限定理
设 $\eta_n\sim B(n,p)$，其中 $p\in(0,1)$ 固定。则对任意实数 $x$，

$$
\lim_{n\to\infty}P\!\left\{\frac{\eta_n-np}{\sqrt{np(1-p)}}\le x\right\}=\Phi(x).
$$
:::

:::fragment
:::important 实际意义
$n$ 足够大且近似适用时，可用

$$
N\!\left(np,\;np(1-p)\right)
$$

近似二项分布，从而用正态分布函数计算次数的区间概率。
:::
:::

:::notes
来源：第五章原课件第 25–26 页。

这是独立同分布中心极限定理应用于 0-1 变量的结果。p 固定是极限陈述的一部分；实际计算还要关注 np 与 n(1-p)，仅有 n 很大并不充分保证近似精度。
:::

<!-- slide -->
---
id: "ch05-p025-1"
title: "定理三的证明：把二项变量写成独立和"
type: "normal"
original: "25–26"
---

**第一步：用独立的 $0-1$ 变量表示发生次数**

$$
\eta_n=\sum_{k=1}^nX_k,\qquad
P\{X_k=1\}=p,\quad P\{X_k=0\}=1-p.
$$

:::fragment
**第二步：计算单次试验的期望和方差**

$$
E(X_k)=p,\qquad D(X_k)=p(1-p)>0.
$$
:::

:::fragment
**第三步：应用独立同分布的中心极限定理**

$$
P\!\left\{\frac{\sum_{k=1}^nX_k-np}{\sqrt{np(1-p)}}\le x\right\}
\longrightarrow\Phi(x).
$$
:::

:::notes
来源：第五章原课件第 25–26 页。

若 η_n 原来只以分布给出，可构造独立 Bernoulli 变量之和与它同分布；这里采用计数模型下的直接表示。对比伯努利大数定律：相同的指示变量，用大数定律解释频率稳定，用中心极限定理近似次数分布。
:::

<!-- slide -->
---
id: "ch05-p026"
title: "二项分布的正态近似：计算方法"
type: "normal"
original: "26"
---

1. **建立模型**：$X\sim B(n,p)$，并检查独立、同概率的试验假设。
2. **求中心与尺度**：$\mu=np$，$\sigma=\sqrt{np(1-p)}$。
3. **标准化并查表**：将事件边界减去 $\mu$、除以 $\sigma$。

:::fragment
对整数 $a<b$，不作连续性修正时，

$$
P\{a<X\le b\}\approx
\Phi\!\left(\frac{b-\mu}{\sigma}\right)
-\Phi\!\left(\frac{a-\mu}{\sigma}\right).
$$
:::

:::fragment
:::note 连续性修正
整数事件 $a<X\le b$ 包含 $a+1,\ldots,b$；连续性修正后的正态边界为 $a+0.5$ 与 $b+0.5$。
:::
:::

:::notes
来源：第五章原课件第 26 页。

后面两道例题采用未作连续性修正的正态近似，与原课程的计算方法一致。修正需先把整数事件写清：例如 X>200 等价于 X≥201，对应正态边界 200.5。正态近似是近似值，不能把它标成精确概率。
:::

<!-- slide -->
---
id: "ch05-p027"
title: "二项分布的正态近似：观察偏斜"
type: "normal"
original: "27"
---

记 $q=1-p$，$\varphi$ 为标准正态密度。比较整数点 $k$ 处的概率与正态近似：

$$
P\{X=k\}=\binom nkp^kq^{n-k},\qquad
P\{X=k\}\approx\frac1{\sqrt{npq}}\varphi\!\left(\frac{k-np}{\sqrt{npq}}\right).
$$

:::fragment
:::columns
:::column
:::plot
{"kind":"compare-normal","series":[[500,0.01]],"labelSize":36}
:::
:::
:::column
:::plot
{"kind":"compare-normal","series":[[1000,0.01]],"labelSize":36}
:::
:::
:::
:::

:::notes
来源：第五章原课件第 27 页。

两图 p=0.01，np 分别为 5 和 10。注意右偏及尾部差异；较大 n 不意味着整个取值范围都近似得同样好。这里用密度在整数点的高度近似单点质量，宽度为 1，不要把连续型变量的单点概率误认为密度值。
:::

<!-- slide -->
---
id: "ch05-p027-1"
title: "二项分布的正态近似：中心区域更贴合"
type: "normal"
original: "27"
---

这两图取 $p=0.005$，$np$ 分别为 25 和 50。随着有效发生次数增加，中心区域的正态近似更贴合。

:::columns
:::column
:::plot
{"kind":"compare-normal","series":[[5000,0.005]],"labelSize":36}
:::
:::
:::column
:::fragment
:::plot
{"kind":"compare-normal","series":[[10000,0.005]],"labelSize":36}
:::
:::
:::
:::

:::fragment
:::note
使用正态近似时，同时关注 $np$ 与 $n(1-p)$，并检查所求事件是否处在尾部。
:::
:::

:::notes
来源：第五章原课件第 27 页。

四幅图保留原课件参数。前后两页的 p 不同；应分别在每页的固定 p 下比较 n 增加的效果，不能把四图当作同一固定 p 的极限序列。尾部事件对近似误差更敏感。
:::

<!-- slide -->
---
id: "ch05-p028"
title: "例 1 · 船舶波浪冲击：建立模型"
type: "normal"
original: "28"
---

:::example 例 1
一船舶每遭受一次海浪冲击，纵摇角大于 $3^\circ$ 的概率为 $1/3$。遭受 90 000 次冲击时，其中**超过 29 500 次、不超过 30 500 次**纵摇角大于 $3^\circ$ 的概率是多少？
:::

:::fragment
**解：设 $X$ 为纵摇角大于 $3^\circ$ 的冲击次数。**

假设各次冲击是否超过该角度相互独立，则

$$
X\sim B\!\left(90000,\frac13\right).
$$

所求为 $P\{29500<X\le30500\}$。
:::

:::notes
来源：第五章原课件第 28 页。

先让学生指出单次试验、成功事件、重复次数和成功概率。实际海浪冲击可能相关，本题按独立重复试验模型计算。题意明确为左端点不包含、右端点包含，与原课件的求解事件一致。
:::

<!-- slide -->
---
id: "ch05-p029"
title: "例 1 · 船舶波浪冲击：标准化与计算"
type: "normal"
original: "29–30"
---

**求期望与标准差**

$$
\mu=np=30000,\qquad
\sigma=\sqrt{np(1-p)}=\sqrt{20000}.
$$

:::fragment
**将区间边界标准化**

$$
\frac{29500-30000}{\sqrt{20000}}\approx-3.5355,\qquad
\frac{30500-30000}{\sqrt{20000}}\approx3.5355.
$$
:::

:::fragment
:::important 正态近似结果
$$
\begin{aligned}
P\{29500<X\le30500\}
&\approx\Phi(3.5355)-\Phi(-3.5355)\\
&=2\Phi(3.5355)-1\approx0.9996.
\end{aligned}
$$
:::
:::

:::notes
来源：第五章原课件第 29–30 页。

本页不作连续性修正，计算值约为 0.999593；若用修正边界 29500.5 和 30500.5，结果四舍五入至四位小数仍为 0.9996。中间标准化值适当保留位数，避免过早取整影响最终结果。
:::

<!-- slide -->
---
id: "ch05-p031"
title: "例 2 · 老年人寿保险：把亏本写成事件"
type: "normal"
original: "31"
---

:::example 例 2
1 万人参加某项老年人寿保险，每人每年交 200 元；若投保人在该年死亡，公司赔付 1 万元。每人的年死亡概率为 $0.017$，求公司一年内该项业务的亏本概率。
:::

:::fragment
**解：假设各人的死亡事件相互独立。** 设死亡人数为 $X$，则

$$
X\sim B(10000,0.017).
$$
:::

:::fragment
保费收入为 200 万元，赔付为 $10000X$ 元，故

$$
\{\text{亏本}\}=\{10000X>2000000\}=\{X>200\}.
$$
:::

:::notes
来源：第五章原课件第 31 页。

只考虑题设保费与死亡赔付，不计其他收入、费用。先把金额比较转成人数阈值，再做概率近似。恰好死亡 200 人时收支相等，亏本对应严格大于 200。
:::

<!-- slide -->
---
id: "ch05-p032"
title: "例 2 · 老年人寿保险：计算右尾概率"
type: "normal"
original: "32"
---

**求期望与标准差**

$$
\mu=10000\times0.017=170,\qquad
\sigma=\sqrt{10000\times0.017\times0.983}\approx12.927.
$$

:::fragment
**把亏本阈值标准化**

$$
z=\frac{200-170}{12.927}\approx2.3207.
$$
:::

:::fragment
:::important 未作连续性修正的正态近似
$$
P\{X>200\}\approx1-\Phi(2.3207)\approx0.0102.
$$

在题设模型下，亏本概率约为 **1%**。
:::
:::

:::notes
来源：第五章原课件第 32 页。

区分近似概率和精确二项概率。若作连续性修正，应将 X≥201 对应到 200.5 的边界，所得正态近似约为 0.0092。两种方法有差异，所以讲解与板书时要保持同一种约定。
:::

<!-- slide -->
---
id: "ch05-p033"
title: "本章小结：稳定性与分布近似"
type: "summary"
original: "33"
---

| 问题 | 大数定律 | 中心极限定理 |
|---|---|---|
| 关注什么 | 平均值接近哪个常数 | 标准化波动接近什么分布 |
| 典型结论 | $\overline X_n\xrightarrow{P}\mu$ | $P\{Y_n\le x\}\to\Phi(x)$ |
| 作用 | 用频率或平均值估计参数 | 近似计算区间或尾部概率 |

:::fragment
### 中心极限定理的三种情形

- **独立同分布**：共同有限正方差。
- **李雅普诺夫**：允许不同分布，需满足高阶矩条件。
- **棣莫佛—拉普拉斯**：二项分布，是独立同分布情形的推论。
:::

:::notes
来源：第五章原课件第 33 页。

最后回到同一组独立同分布变量：平均值的波动尺度缩小为 σ/√n，而除以该尺度后的标准化波动趋于标准正态。让学生解释为什么“平均值稳定”和“标准化波动仍有分布”可以同时成立。
:::
