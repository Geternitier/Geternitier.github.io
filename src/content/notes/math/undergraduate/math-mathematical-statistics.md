---
title: "数理统计"
description: "梳理抽样分布、点估计及其评价、区间估计与假设检验。"
date: 2026-12-07
category: math
tags: ["抽样分布", "参数估计", "点估计", "区间估计", "假设检验"]
topic: "本科"
topicSlug: "undergraduate"
order: 11
slug: math-mathematical-statistics
---

## 1. 抽样

### 1.1 概念

#### 抽样

**总体**是所讨论问题有关对象的全体构成的集合，**抽样**是从总体中选择部分对象构成集合。

1. **简单随机抽样**：每个样本点被抽样的概率相等；每个样本组合被抽中的事件独立。
2. 从总体$X$中简单随机抽样获得的$n$个个体$X_1,\dots,X_n$称为**简单随机样本**。
   1. $X_1,\dots,X_n$相互独立；
   2. $X_1,\dots,X_n$和总体$X$有相同的概率分布。

蕴含：

1. 总体服从连续分布，则 $\boldsymbol f(\boldsymbol x)=\prod_{i=1}^nf(x_i)$，$\boldsymbol F(\boldsymbol x)=\prod_{i=1}^nF(x_i)$；
2. 总体服从离散分布，则 $P(\boldsymbol x)=\prod_{i=1}^nP(x_i)$，$\boldsymbol F(\boldsymbol x)=\prod_{i=1}^nF(x_i)$。



#### 统计量

**统计量**是以样本为自变量的函数。

1. 样本均值：$\overline X=\frac 1 n \sum_{i=1}^nX_i$；
2. 样本方差：$S^2=\frac 1 {n-1}\sum_{i=1}^n(X_i-\overline X)^2$，样本标准差：$S=\sqrt{S^2}$。
3. 样本$k$阶原点矩：$A_k=\frac1n\sum_{i=1}^nX_i^k$；
4. 样本$k$阶中心矩：$B_k=\frac1n\sum_{i=1}^n(X_i-\overline X)^k$。

顺序统计量：将样本升序，第 $k$ 位的随机变量为第 $k$ 顺序统计量。

1. $X_{(1)}=\min\{X_1,\dots,X_n\}$，$F_{(1)}(x)=1-[1-F(x)]^n$；
2. $X_{(n)}=\max\{X_1,\dots,X_n\}$，$F_{(n)}=F(x)^n$。



#### 抽样定理

总体 $X$，样本 $X_1,...,X_n$，样本均值 $\overline X$，样本方差 $S^2$，则有：

1. $E(\overline X)=E(X)$；$D(\overline X)=\frac1nD(X)$。
2. $E(S^2)=D(X)$。
3. 当$n$足够大时，$\overline X\sim\mathbb N(E(X),\frac1nD(X))$。

抽样均值分布：

1. 单正态总体：$X\sim\mathbb N(\mu,\sigma^2)$，简单随机样本 $X_1,\dots,X_n$，则有 $\overline X\sim\mathbb N(\mu,\frac{\sigma^2}n)$。
2. 双正态总体：$X\sim\mathbb N(\mu_1,\sigma_1^2),Y\sim\mathbb N(\mu_2,\sigma_2^2)$，$X,Y$ 相互独立，简单随机样本 $X_1,\dots,X_m$ 和 $Y_1,\dots,Y_n$，则有 $\overline X\pm\overline Y\sim\mathbb N(\mu_1\pm\mu_2,\frac{\sigma_1^2}m+\frac{\sigma_2^2}n)$。
3. 非正态总体：$E(X)=\mu,D(X)=\sigma^2$，简单随机样本$X_1,\dots,X_n$，当 $n$ 较大时，近似有 $\overline X\sim\mathbb N(\mu,\sigma^2)$。
4. 任意总体：$E(X)=\mu,D(X)=\sigma^2$，简单随机样本$X_1,\dots,X_n$，则$E(\overline X)=\mu,D(\overline X)=\frac{\sigma^2}n,E(S^2)=\sigma^2$。



**众数**指 $f(x)$ 取得最大值时的 $x$ 的取值，记为 $Mode(X)$。

### 1.2 抽样分布

#### 卡方分布

$X_1,...,X_n$ 相互独立且服从 $\mathbb N(0,1)$，称随机变量 $\mathcal X^2=\sum_{i=1}^nX_i^2$ 服从自由度为 $n$ 的 $\mathcal X^2$ 分布，记为 $\mathcal X^2(n)$。

$\mathcal X^2(n)=Gamma(\frac n2,2)$，概率密度函数$f(x)=\begin{cases}\frac1{2^{\frac n2}\Gamma(\frac n2)}x^{\frac n2-1}\mathrm e^{-\frac x2}&x\gt0\\0&x\le 0\end{cases}$。

基本性质和形状：

1. $X\in[0,+\infty)$；$M_X(t)=(1-2t)^{-\frac n2},t\lt\frac12$；$E(X)=n,D(X)=2n$。
2. $Mode(X)=\max(0,n-2)$，当 $n$ 较小时，峰值靠近 $0$，自由度增加后，峰值逐渐向右移动。
3. $\mathcal X^2$ 分布的**正态收敛性**：$n\rightarrow+\infty,\frac{X-n}{\sqrt{2n}}\rightarrow\mathbb N(0,1)$。
   1. 偏度 $\gamma_1=\sqrt{\frac8n}$，说明 $\mathcal X^2$ 分布右偏，且 $n$ 越大越接近对称；
   2. 超额峰度 $\gamma_2=\frac{12}n$，说明 $n$ 越大，越接近正态分布。
4. $\mathcal X^2$ 分布的**可加性**：$X_1\sim\mathcal X^2(n_1),X_2\sim\mathcal X^2(n_2)$，$X_1,X_2$相互独立，$X_1+X_2\sim\mathcal X^2(n_1+n_2)$。
5. $X\sim\mathcal X^2(n)$，给定 $\alpha$，$x$ 满足$P(X\gt x)=\alpha$，则称 $x$ 为 $\mathcal X^2(n)$ 的**上** $\alpha$ **分位点**，记为 $\mathcal X^2_\alpha(n)$。



**方差抽样分布定理**：$X_1,...,X_n$ 服从 $\mathbb N(\mu,\sigma^2)$，样本方差 $S^2$，

1. 显然 $\sum_{i=1}^n\frac{(X_i-\mu)^2}{\sigma^2}\sim\mathcal X^2(n)$；
2. 不确定 $\mu$ 时，$\sum_{i=1}^n\frac{(X_i-\overline X)^2}{\sigma^2}\sim\mathcal X^2(n-1)$，即 $\frac{(n-1)S^2}{\sigma^2}\sim\mathcal X^2(n-1)$。

证明：

1. 设$Z_i=\frac{X_i-\mu}{\sigma}$， $Z_i-\overline Z=\frac{X_i-\overline X}{\sigma}$，则 $\sum_{i=1}^n\frac{(X_i-\overline X)^2}{\sigma^2}=\sum_{i=1}^n(Z_i-\overline Z)^2$；
2. $Z_i\sim\mathbb N(0,1)$，记$\boldsymbol Z=(Z_1,\dots,Z_n)^T\sim\mathbb N(0,\boldsymbol I_n)$；
3. 取正交矩阵 $\boldsymbol Q$，其第一行为 $\frac1{\sqrt n}(1,1,\dots,1)$，令 $\boldsymbol Y=\boldsymbol Q\boldsymbol Z$，则 $\boldsymbol Y\sim\mathbb N(0,\boldsymbol Q\boldsymbol I_n\boldsymbol Q^T)=\mathbb N(0,\boldsymbol I_n)$；
4. 于是有 $Y_1=\sqrt{n}\overline Z$，且 $\sum_{i=1}^nZ_i^2=\sum_{i=1}^nY_i^2$；
5. 因此 $\sum_{i=1}^n(Z_i-\overline Z)^2=\sum_{i=1}^nZ_i^2-n\overline Z^2=\sum_{i=1}^n Y_i^2-Y_1^2=\sum_{i=2}^n Y_i^2\sim\mathcal X^2(n-1)$。

同时，这也说明 $Y_1=\sqrt n\frac{\overline X-\mu}\sigma$ 与 $\sum_{i=2}^n Y_i^2=\frac{(n-1)S^2}{\sigma^2}$ 相互独立，即在正态总体下， $\overline X$ 和 $S^2$ 相互独立。

样本方差分布的自由度为 $n-1$，原因在于样本均值的 $n$ 个偏差和为 $0$，确定了 $n-1$ 个偏差就能确定另一个。



$t$ 分布的引入，**均值抽样分布定理**：

1. $\overline X\sim\mathbb N(\mu,\frac{\sigma^2}n)$，于是$\frac{\sqrt n(\overline X-\mu)}{\sigma}\sim\mathbb N(0,1)$；
2. 由方差抽样分布，$\frac{(n-1)S^2}{\sigma^2}\sim\mathcal X^2(n-1)$，且 $\overline X$ 和 $S^2$ 相互独立；
3. $\sigma$未知时，用 $S^2$ 进行替代，$T=\frac{\frac{\sqrt n(\overline X-\mu)}{\sigma}}{\sqrt{\frac{(n-1)S^2}{(n-1)\sigma^2}}}=\frac{\overline X-\mu}{\frac S{\sqrt n}}\sim t(n-1)$。



#### t分布

$X\sim\mathbb N(0,1),Y\sim\mathcal X^2(n)$，$X,Y$ 相互独立，称随机变量 $T=\frac X{\sqrt{\frac Yn}}$ 服从自由度为 $n$ 的 $t$ 分布。

概率密度函数 $f(t)=\frac{\Gamma(\frac{n+1}2)}{\sqrt{n\pi}\Gamma(\frac n2)}(1+\frac{t^2}n)^{-\frac{n+1}2}$。

基本性质和形状：

1. 当 $n\le 1$，$E(T)$ 不存在；当 $n\gt1$，$E(T)=0$。
2. 当 $n\le 1$，方差不存在；当 $1\lt n\le 2$，方差无穷大；当 $n\gt2$，$D(T)=\frac n{n-2}>1$。
3. $t$分布的正态收敛性：$\lim_{n\rightarrow\infty}f(x)=\frac{1}{\sqrt{2\pi}}e^{-\frac{x^2}2}$。
   1. $f(t)=f(-t)$，$t$ 分布关于原点对称。
   2. $n$ 偏小时，峰值低于正态分布，两侧更高；$n$ 越大，分布越接近正态分布。
   3. 样本量越大，样本方差对总体方差的估计越稳定。
4. $T\sim t(n)$，给定 $\alpha$，若 $x$ 满足 $P(t\gt x)=\alpha$，称 $x$ 为 $t(n)$ 的**上** $\alpha$ **分位点**，记为 $t_\alpha(n)$。




#### F分布

$X\sim\mathcal X^2(n_1),Y\sim\mathcal X^2(n_2)$，$X,Y$ 相互独立，称随机变量 $F=\frac{\frac X{n_1}}{\frac Y{n_2}}$ 服从自由度为 $n_1,n_2$ 的 $F$ 分布，记为$F(n_1,n_2)$，其中 $n_1$ 为分子自由度，$n_2$ 为分母自由度。

1. $f\gt0$，$F\gt0$，$F$ 分布右偏；
2. 当 $n_2\le2$，$E(F)$不存在；当 $n_2\gt2$，$E(F)=\frac{n_2}{n_2-2}$。
3. 当 $n_2\le 4$，$D(F)$不存在；当 $n_2\gt4$，$D(F)=\frac{2n_2^2(n_1+n_2-2)}{n_1(n_2-2)^2(n_2-4)}$。
4. 当 $n_1\le2$，$Mode(f)$ 在零点附近；当 $n_1\gt2$，$Mode(f)=\frac{n_2(n_1-2)}{n_1(n_2+2)}$。
5. $F\sim F(n_1,n_2)$，给定 $\alpha$，若 $x$ 满足 $P(F>x)=\alpha$，称 $x$ 为 $F(n_1,n_2)$ 的**上** $\alpha$ **分位点**，记为 $F_\alpha(n_1,n_2)$。
6. 倒数对称性：$F\sim F(n_1,n_2)$，则 $\frac1F\sim{F(n_2,n_1)}$，且有 $F_{1-\alpha}(n_1,n_2)=\frac1{F_\alpha(n_2,n_1)}$。



双总体正态分布逼近定理：

设$X_1,...,X_n$与$Y_1,...,Y_n$分别来自正态总体$\mathbb N(\mu_1,\sigma_1^2)$和$\mathbb N(\mu_2,\sigma_2^2)$，则$\frac{\overline X-\overline Y-(\mu_1-\mu_2)}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}\sim N(0,1)$。



**双总体方差抽样分布定理**：

$X_1,...,X_n$ 与 $Y_1,...,Y_n$ 分别服从 $\mathbb N(\mu_1,\sigma_1^2)$ 和 $\mathbb N(\mu_2,\sigma_2^2)$，样本方差为 $S_1^2$ 和 $S_2^2$，则 $\frac{(S_1^2)/(S_2^2)}{(\sigma_1^2)/(\sigma_2^2)}\sim F(n_1-1,n_2-1)$。



## 2. 参数估计

参数估计是从总体中抽取样本，根据样本统计量来估计和推断所关心的未知参数的方法。

1. 估计量：用于估计总体参数的随机变量。
2. 估计值：估计参数时计算出的统计量的具体值。
3. 两种基本形式：点估计、区间估计。



### 2.1 点估计

依据样本 $\boldsymbol X=(X_1,...,X_n)$ 估计总体分布所含的未知参数 $\theta$ 或 $\theta$ 的函数 $h(\theta)$。

一般 $\theta$ 或 $\theta$ 的函数 $h(\theta)$ 是总体的某个数字特征，如数学期望、方差、相关系数等。



#### 矩估计

用样本原点矩的值估计总体矩。

总体 $X$，$i$ 阶原点矩 $E(X^i)=f_i(x_1,x_2,\dots,x_k)$，其中 $x_1,x_2,\dots,x_k$ 是要估计的未知参数，

抽样得 $X_1,X_2,\dots,X_n$，用 $i$ 阶样本原点矩作为总体原点矩代入，列出 $k$ 个方程组求解。

$\begin{cases}E(X)=f_1(x_1,x_2,\dots,x_k)=\overline X\\E(X^2)=f_2(x_1,x_2,\dots,x_k)=\overline {X^2}\\\vdots\\E(X^k)=f_k(x_1,x_2,\dots,x_k)=\overline {X^k} \end{cases}$。



#### 极大似然估计

总体 $X$，样本 $X_1,X_2,\dots,X_n$，$\theta$ 是要估计的参数，

1. $X$ 为离散随机变量，$P(X=X_i)=f_i(\theta)$，设 $L(\theta)=\prod_{i=1}^nf_i(\theta)$。
2. $X$ 为连续随机变量，概率密度为$f(x,\theta)$，设 $L(\theta)=\prod_{i=1}^nf(x_i,\theta)$。

$L(\theta)$ 代表样本取该值的概率，称为**似然函数**，估计 $\hat\theta$ 是 $L$ 的极大值点，即 $\hat\theta=\arg_\theta \max L(\theta)$。

1. 泊松分布极大似然估计：$\hat\lambda=\overline X$；
2. 指数分布极大似然估计：$\hat\lambda=\frac 1 {\overline{X}}$；
3. 正态分布极大似然估计：$\hat\mu=\overline X,\hat{\sigma^2}=\frac 1 n\Sigma_{i=1}^n(X_i-\overline X)^2$；
4. 均匀分布极大似然估计：$X\sim \mathbb U(a,b)$，$a=\min(X_i),b=\max(X_i)$。



### 2.2 评估分析

1. 有效性：对于某总体未知参数的两个无偏估计量，相应抽样分布的方差越小则越有效。
2. 一致性：随着样本容量增大，估计量越来越接近总体参数。
3. 无偏性：估计量抽样分布的数学期望等于被估总体参数的估计称为无偏估计。
   - 一个参数可以有多个无偏估计。
   - 设总体$X$的$k$阶矩$\mu_k=E(X^k)$，$k\ge1$，无论总体服从什么分布，$k$阶样本矩$A_k=\frac 1 n\Sigma_{i=1}^nX_i^k$都是$k$阶总体矩$\mu_k$的无偏估计量。



示例：

设总体的均值为$\mu$，方差为$\sigma^2$，$X_1,...,X_n$为总体一样本，

样本均值为$\overline X=\frac 1 n \Sigma_{i=1}^nX_i$，样本方差为$S^2=\frac 1 {n-1}\Sigma_{i=1}^n(X_i-\overline X)$，则

$E(\overline X)=\mu,Var(\overline X)=\frac {\sigma^2} n,E(S^2)=\sigma^2$。

所以$\overline X,S^2$为$\mu$和$\sigma^2$的无偏估计。



### 2.3 区间估计

含参数 $\theta$ 的总体 $X\sim F(x;\theta)$，若存在估计量 $L,U$，给定 $\alpha$，有$P\{L\lt\theta\lt U\}=1-\alpha$，称 $(L,U)$ 为 $\theta$ 的**置信水平**为 $1-\alpha$ 的**置信区间**，$\alpha$ 称为**显著性水平**。



#### 单总体均值

$X_1,...,X_n$ 为来自总体的一个样本，计算总体均值 $\mu$ 的置信水平为 $1-\alpha$ 的置信区间。

1. 近似服从正态分布，
   1. $\sigma^2$ 已知：$\frac{\overline X-\mu}{\sigma/\sqrt n}\sim N(0,1)$，置信区间为 $(\overline X-\frac\sigma{\sqrt n}z_{\frac\alpha 2},\overline X+\frac\sigma{\sqrt n}z_{\frac\alpha 2})$。
   2. $\sigma^2$ 未知：$\frac{\overline X-\mu}{S/\sqrt n}\sim t(n-1)$，置信区间为$(\overline X-\frac S{\sqrt n}t_{\frac\alpha 2}(n-1),\overline X+\frac S{\sqrt n}t_{\frac\alpha 2}(n-1))$。
2. 不服从正态分布，样本容量较大：$\frac{\overline X-\mu}{S/\sqrt n}\sim N(0,1)$，置信区间为$(\overline X-\frac S{\sqrt n}z_{\frac\alpha 2},\overline X+\frac S{\sqrt n}z_{\frac\alpha 2})$。



#### 单总体方差

$X_1,...,X_n$ 为来自总体的一个样本，计算总体方差 $\sigma^2$ 的置信水平为 $1-\alpha$ 的置信区间。

1. $\mu$ 已知：$\frac{\sum_{i=1}^n(X_i-\mu)^2}{\sigma^2}\sim\mathcal X^2(n)$，置信区间为$(\frac{\sum_{i=1}^n(X_i-\mu)^2}{\mathcal X^2_{\frac\alpha2}(n)},\frac{\sum_{i=1}^n(X_i-\mu)^2}{\mathcal X^2_{1-\frac\alpha2}(n)})$；
2. $\mu$ 未知：$\frac{(n-1)S^2}{\sigma^2}\sim\mathcal X^2(n-1)$，置信区间为$(\frac{(n-1)S^2}{\mathcal X^2_{\frac\alpha2}(n-1)},\frac{(n-1)S^2}{\mathcal X^2_{1-\frac\alpha2}(n-1)})$。



#### 双总体均值差

$X_1,...,X_{n_1}$和$Y_1,...,Y_{n_2}$是来自某两个总体的样本，且两样本独立。计算关于两总体均值差$\mu_1-\mu_2$的置信水平为$1-\alpha$的置信区间。

1. 两总体近似服从正态分布$N(\mu_1,\sigma_1^2)$和$N(\mu_2,\sigma_2^2)$，
   1. $\mu_1,\mu_2$未知，$\sigma_1^2,\sigma_2^2$已知，$\overline X-\overline Y\sim N(\mu_1-\mu_2,\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2})$。
   2. $\mu_1,\mu_2,\sigma_1^2,\sigma_2^2$未知，但$\sigma_1^2=\sigma_2^2$，$\frac{(\overline X-\overline Y)-(\mu_1-\mu_2)}{S_w\sqrt{1/n_1+2/n_2}}\sim t(n_1+n_2-2)$。
2. 两总体不服从正态分布，但样本量较大，$\overline X-\overline Y\sim N(\mu_1-\mu_2,\frac{S_1^2}{n_1}+\frac{S_2^2}{n_2})$



#### 双总体方差比

$X_1,...,X_{n_1}$和$Y_1,...,Y_{n_2}$是来自某两个总体的样本，且两样本独立。计算关于两总体方差比$\frac{\sigma_1^2}{\sigma_2^2}$的置信水平为$1-\alpha$的置信区间。

估计条件：两总体近似服从正态分布$N(\mu_1,\sigma_1^2)$和$N(\mu_2,\sigma_2^2)$，$\mu_1,\mu_2,\sigma_1^2,\sigma_2^2$未知。

$\frac{S_1^2/S_2^2}{\sigma_1^2/\sigma_2^2}\sim F(n_1-1,n_2-1)$。



## 3. 假设检验

**假设检验**指对总体分布的参数进行假设，使用样本进行检验的过程。

1. 提出「$\theta=\theta_0$」作为**原假设** $H_0$，对立假设「$\theta\neq\theta_0$」或单侧假设「$\theta\gt\theta_0$」称为**备择假设** $H_1$。
2. 根据原假设的参数确定的分布，使用样本验证该参数是否在显著性水平为 $\alpha$ 的置信区间内。
   - 小概率原理：概率接近 0 的事件在一次观察中难以发生，如果发生则拒绝原假设。
3. 检验时，若$H_0$成立但被拒绝，称为**第一类错误**；$H_1$错误但被接受，称为**第二类错误**。

**显著性水平**$\alpha$是犯第一类错误概率的上限。
