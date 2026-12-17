<!-- slide -->
---
id: ch3-102
title: 第三章知识结构
type: normal
original: "96"
---

:::raw
<div class="knowledge"><div class="knowledge-root">二维随机变量</div><div class="knowledge-items"><div>定义与 n 维推广</div><div>联合分布函数 · 定义与性质</div><div>联合分布律 / 联合概率密度</div><div>边缘分布 · 条件分布</div><div>随机变量的相互独立性</div></div></div>
:::

:::fragment
:::note
联合分布 → 边缘分布；联合分布 → 条件分布；边缘分布 + 相应条件分布 → 联合分布。
:::
:::

<!-- slide -->
---
id: ch3-103
title: 练习 · 联合密度与区域概率
type: question
original: "97"
---

$$f(x,y)=\begin{cases}k(6-x-y),&0<x<2,\ 2<y<4,\\0,&\text{otherwise}.\end{cases}$$

:::fragment
:::card 请先独立思考
<p>（1）确定常数 $k$；</p><p>（2）求 $P\{X<1,Y<3\}$；</p><p>（3）求 $P\{X<1.5\}$；</p><p>（4）求 $P\{X+Y\le4\}$。</p>
:::
:::

<!-- slide -->
---
id: ch3-104
title: 练习（1）· 确定常数 k
type: normal
original: "98"
---

$$1=\iint_Df(x,y)\,\mathrm dx\,\mathrm dy,\quad D=\{(x,y):0<x<2,\ 2<y<4\}$$

:::fragment
$$\int_2^4 k(6-x-y)\,\mathrm dy=k\left[(6-x)y-\frac{y^2}2\right]_2^4=k(6-2x)$$
:::

:::fragment
$$\int_0^2k(6-2x)\,\mathrm dx=k[6x-x^2]_0^2=8k$$
:::

:::fragment
$$\boxed{k=\frac18}$$
:::

<!-- slide -->
---
id: ch3-105
title: 练习（2）· 两个变量同时受限
type: normal
original: "99"
---

积分区域须与支持集相交，因此区域为 $0<x<1$、$2<y<3$。

:::fragment
$$\begin{aligned}P\{X<1,Y<3\}&=\int_0^1\int_2^3\frac18(6-x-y)\,\mathrm dy\,\mathrm dx\\&=\frac18\int_0^1\left[(6-x)y-\frac{y^2}2\right]_2^3\mathrm dx\\&=\frac18\int_0^1\left(\frac72-x\right)\mathrm dx\\&=\frac18\left[\frac72x-\frac{x^2}2\right]_0^1=\boxed{\frac38}.\end{aligned}$$
:::

<!-- slide -->
---
id: ch3-106
title: 练习（3）· 只限制 X
type: normal
original: "100"
---

当 $0<x<1.5$ 时，$y$ 仍在整个区间 $(2,4)$ 上积分。

:::fragment
$$\begin{aligned}P\{X<1.5\}&=\int_0^{1.5}\int_2^4\frac18(6-x-y)\,\mathrm dy\,\mathrm dx\\&=\frac18\int_0^{1.5}(6-2x)\,\mathrm dx\\&=\frac18[6x-x^2]_0^{1.5}=\frac18(9-2.25)=\boxed{\frac{27}{32}}.\end{aligned}$$
:::

<!-- slide -->
---
id: ch3-107
title: 练习（4）· 和的概率：确定区域
type: normal
original: "101"
---

先与支持集相交：

:::fragment
$$0<x<2,\quad2<y<4,\quad x+y\le4$$
:::

:::fragment
:::note
对每个 $x\in(0,2)$，积分区间为 $2<y\le4-x$。
:::
:::

:::fragment
$$P\{X+Y\le4\}=\int_0^2\int_2^{4-x}\frac18(6-x-y)\,\mathrm dy\,\mathrm dx$$
:::

<!-- slide -->
---
id: ch3-108
title: 练习（4）· 完成积分
type: normal
original: 101（续）
---

$$\begin{aligned}P\{X+Y\le4\}&=\frac18\int_0^2\left[(6-x)y-\frac{y^2}2\right]_2^{4-x}\mathrm dx\\&=\frac18\int_0^2\left(6-4x+\frac{x^2}2\right)\mathrm dx\\&=\frac18\left[6x-2x^2+\frac{x^3}6\right]_0^2\\&=\frac18\left(12-8+\frac43\right)=\boxed{\frac23}.\end{aligned}$$

<!-- slide -->
---
id: ch3-109
title: 练习答案汇总
type: summary
layout: grid
original: "102"
---

:::card （1）常数
$$k=\frac18$$
:::

:::fragment
:::card （2）联合事件
$$P\{X<1,Y<3\}=\frac38$$
:::
:::

:::fragment
:::card （3）边缘事件
$$P\{X<1.5\}=\frac{27}{32}$$
:::
:::

:::fragment
:::card （4）和的事件
$$P\{X+Y\le4\}=\frac23$$
:::
:::
