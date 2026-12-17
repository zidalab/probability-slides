<!-- slide -->
---
id: "ch07-p001"
title: "第七章 · 参数估计"
type: "title"
original: "1"
---

概率论与数理统计 · 2026

:::notes
来源：第七章原课件第 1 页。
:::

<!-- slide -->
---
id: "ch07-p002"
title: "参数估计的知识架构"
type: "normal"
original: "2"
---

:::columns
:::column
:::definition 点估计
- 矩估计
- 最大似然估计
- 估计量的性质：
  - 无偏性
  - 有效性
  - 相合性
:::
:::
:::column
:::fragment
:::definition 区间估计
- 置信区间的定义
- 枢轴量思想
- 常见参数的区间估计
- 置信水平与区间长度
:::
:::
:::
:::

:::notes
来源：第七章原课件第 2 页。
:::

<!-- slide -->
---
id: "ch07-p003"
title: "点估计 · Point Estimation"
type: "normal"
original: "3"
---

:::definition 目标
用一个**统计量**来估计未知参数。
:::

:::fragment
### 基本思想

- 设总体分布含未知参数 $\theta$。
- 从样本 $X_1,\ldots,X_n$ 构造统计量 $\hat\theta=g(X_1,\ldots,X_n)$。
- 用 $\hat\theta$ 作为 $\theta$ 的估计值。
:::

:::notes
来源：第七章原课件第 3 页。
:::

<!-- slide -->
---
id: "ch07-p003-1"
title: "常见点估计方法"
type: "normal"
original: "3"
---

:::columns
:::column
:::note 矩估计 · Method of Moments
- 用样本矩代替理论矩。
- 思想直观，计算简单。
:::
:::
:::column
:::fragment
:::note 最大似然估计 · Maximum Likelihood Estimation (MLE)
- 选择使样本出现概率最大的参数值。
- 理论地位最高、应用最广。
:::
:::
:::
:::

:::notes
来源：第七章原课件第 3 页。
:::

<!-- slide -->
---
id: "ch07-p004"
title: "区间估计 · Interval Estimation"
type: "normal"
original: "4"
---

:::definition 目标
给出一个**区间**，并说明参数落在该区间内的**可信程度**。
:::

:::fragment
### 置信区间的基本形式

$$
P\bigl\{\theta\in[L(X),U(X)]\bigr\}=1-\alpha.
$$

- $[L,U]$：置信区间。
- $1-\alpha$：置信水平（如 95%、99%）。
:::

:::notes
来源：第七章原课件第 4 页。
:::

<!-- slide -->
---
id: "ch07-p004-1"
title: "常见置信区间与构造方法"
type: "normal"
original: "4"
---

:::columns
:::column
### 常见置信区间类型

- **均值的置信区间**
  - 正态总体（$\sigma$ 已知 / 未知）
  - 大样本近似（CLT）
- **方差的置信区间**：基于 $\chi^2$ 分布
- **比例参数的置信区间**
- **参数函数的置信区间**
:::
:::column
:::fragment
:::note 构造方法 · 核心思想
- 枢轴量法（pivot）。
- 利用已知分布（正态 / $t$ / $\chi^2$ / $F$）。
:::

:::important
区间估计回答的是：

**“我们对这个估计有多大把握？”**
:::
:::
:::
:::

:::notes
来源：第七章原课件第 4 页。
:::
