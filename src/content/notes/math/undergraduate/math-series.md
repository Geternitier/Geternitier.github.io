---
title: "级数"
description: "讨论级数收敛条件、级数重排和函数级数，整理幂级数与傅里叶级数。"
date: 2026-12-07
category: math
tags: ["收敛性", "函数级数", "幂级数", "傅里叶级数"]
topic: "本科"
topicSlug: "undergraduate"
order: 9
slug: math-series
---

## 1. 级数

### 概念

给定数列$\{a_n\}$，$\sum_{n=1}^\infty a_n$称为**级数**，$\sum_{i=1}^n a_i$称为**部分和**。

1. 若部分和收敛，称级数**收敛**，称部分和的极限为级数的极限。
2. 若$\sum|a_n|$收敛，称$\sum a_n$**绝对收敛**，此时$\sum a_n$收敛；
3. 若$\sum a_n$收敛而$\sum|a_n|$发散，称$\sum a_n$**条件收敛**。
4. 若$\sum a_n$收敛，$r_n=\sum_{k=n+1}^{+\infty}a_k$称为级数的**余项**，且$\lim_{n\rightarrow+\infty}r_n=0$。

**级数收敛蕴含性质**：

1. 运算：$A=\sum a_n,B=\sum b_n$

   1. $A+B=\sum(a_n+b_n)$。
   2. 定义级数的积$c_n=\sum_{k=0}^na_kb_{n-k}$
      1. 若$\sum a_n$绝对收敛，则$\sum c_n=AB$。
      2. 若已知$\sum c_n=C$，则$C=AB$。
2. 在级数中增加、去掉或改变有限项，不改变级数的敛散性。



### 收敛条件

**必要条件**：

1. 级数收敛，则$\lim_{n\rightarrow\infty}a_n=0$。
2. 级数收敛，则$\forall\varepsilon\gt0,\exists N\in\mathbb N$，当$m\geq n\geq N$有$|\sum_{k=n}^ma_k|\leq\varepsilon$。
3. 正项级数收敛当且仅当其部分和有界。

**充分条件**：

1. 比较：$\sum c_n$收敛，且$\forall n\in\mathbb N$有$|c_n|\geq|a_n|$，则$\sum a_n$收敛。

2. 极限比较：若$\lim_{n\rightarrow+\infty}\frac{a_n}{b_n}=l$，则
   1. $0\lt l\lt+\infty$，$\sum a_n$与$\sum b_n$同敛散；
   2. $l=0$，$\sum b_n$收敛则$\sum a_n$收敛；
   3. $l=+\infty$，$\sum b_n$发散则$\sum a_n$发散。

3. 根值：$\sum a_n$，$\alpha=\lim\sup_{n\rightarrow\infty}\sqrt[n]{|a_n|}$，当$\alpha\lt1$，$\sum a_n$收敛；当$a\gt1$，$\sum a_n$发散。

4. 比值：

   1. 当$\lim\sup_{n\rightarrow\infty}|\frac{a_{n+1}}{a_n}|<1$，$\sum a_n$收敛；
   2. 若$\exists N\gt0$，$\forall n\gt N$有$|\frac{a_{n+1}}{a_n}|\geq1$，$\sum a_n$发散。
5. 积分：设$f(x)$在$[1,+\infty)$上非负递减，则$\sum f(n)$与$\int_1^{+\infty}f(x)dx$同敛散。



莱布尼茨判别法：若交错级数$\sum_{n=1}^{+\infty}(-1)^{n-1}u_n$满足：

1. $u_n$单调递减；
2. $\lim_{n\rightarrow+\infty}u_n=0$；

则级数收敛，且其和$S\le u_1$，余项$|r_n|\le u_{n+1}$。




### 常见级数

1. 几何/等比级数：$\sum_{n=0}^{+\infty}q^n$，$|q|\lt1$时收敛，和为$\frac{1}{1-q}$；$|q|\ge1$时发散。
2. $p$级数：$\sum_{n=1}^{+\infty}\frac1{n^p}\begin{cases}\text{收敛，}p\gt1\\\text{发散，}p\le1\end{cases}$。
3. 调和级数：$\sum_{n=1}^{+\infty}\frac1n$发散，是$p=1$的$p$级数。
4. $\sum_{n=2}^\infty \frac1{n(\log n)^p}$收敛，则$p\gt1$。
5. $\mathrm e=\sum_{n=0}^\infty\frac1{n!}=\lim_{n\rightarrow\infty}(1+\frac1n)^n$。
6. $\sum_{n=1}^\infty a_n$收敛当且仅当$\sum_{k=0}^\infty 2^ka_{2^k}$收敛。



### 级数重排

设$\{k_n\}$是$\mathbb N$到$\mathbb N$的双射，$a'_n=a_{k_n}$，则称$\sum a'_n$是$\sum a_n$的一个重排。

重排的蕴含性质：

1. 实级数$\sum a_n$条件收敛，对$-\infty\leq\alpha\leq\beta\leq+\infty$，存在重排级数$\sum a'_n$，其部分和$s'_n$满足$\lim\sup_{n\rightarrow\infty}s_n'=\eta,\lim\inf_{n\rightarrow\infty}s'_n=\alpha$。
2. 复级数$\sum a_n$绝对收敛，则$\sum a_n$的所有重排都收敛，且收敛到相同的和。



### 函数级数

$\{f_n\}_{n=1}^\infty$是定义在$E$上的一个函数序列。

1. 函数列收敛：
   1. 设$\forall x\in E$有数列$\{f_n(x)\}$收敛，定义$f(x)=\lim_{n\rightarrow\infty}f_n(x),x\in E$；
   2. 此时称$\{f_n\}$在$E$收敛，称$f$是$\{f_n\}$的极限或极限函数，称$\{f_n\}$逐点收敛到$f$。
2. 函数级数收敛：
   1. 设$\forall x\in E$有级数$\sum f_n(x)$收敛，定义$f(x)=\sum_{n=1}^\infty f_n(x),x\in E$；
   2. 称$f$为级数$\sum f_n$的和。

$\forall \varepsilon\gt0,\exists N\in\mathbb N$使$\forall n\geq N,\forall x\in E$有$|f_n(x)-f(x)|\leq\varepsilon$，称$f_n$在$E$**一致收敛**。若函数级数的部分和一致收敛，则称函数级数一致收敛。

一致收敛的蕴含性质：

1. 柯西收敛：$\{f_n\}$一致收敛于$E$，当且仅当$\forall\varepsilon\gt0,\exists N\in\mathbb N$使$\forall m,n\geq N,\forall x\in E$有$|f_m(x)-f_n(x)|\leq\varepsilon$。
2. $M_n=\sup_{x\in E}|f_n(x)-f(x)|$，则$\{f_n\}$一致收敛于$f$当且仅当$\lim_{n\rightarrow\infty}M_n=0$。
3. 若对$x\in E,n\in\mathbb N$有$|f_n(x)|\leq M_n$且$M_n$收敛，则$\sum f_n$一致收敛。

一致收敛和连续性：$\{f_n\}$是$E$上的连续函数序列，若$\{f_n\}$一致收敛于$f$，则$f$在$E$连续。

1. 紧集上的连续函数序列$\{f_n\}$逐点收敛到连续函数$f$，且$f_n(x)\geq f_{n+1}(x)$对$\forall x,\forall n\in\mathbb N$成立，则$\{f_n\}$一致收敛于$f$。
2. 逐项积分：$\int_a^bS(x)dx=\sum_{n=1}^{+\infty}\int_a^bu_n(x)dx$。
3. 逐项求导：若$u_n(x)$在$I$上连续可导，$\sum u_n'(x)$在$I$上一致收敛，则$S'(x)=\sum_{n=1}^{+\infty}u_n'(x)$。



## 2. 幂级数

### 概念

形如$f(x)=\sum c_n(x-a)^n$的函数称为**解析函数**，形如$\sum c_n z^n$的级数称为**幂级数**。

幂级数的蕴含性质：

1. $\sum c_nx^n$在$|x|\lt R$收敛，称$R$为**收敛半径**；
2. $f$在$(-R,R)$任意阶可导可积，且所得级数收敛半径不变。
3. 两个收敛到相同函数的幂级数相等。

求幂级数的和函数，通常先进行逐项求导/积分化为常见级数，求和后再积分/求导。



### 指数函数

$\mathrm e^x$的定义：$E(z)=\sum \frac{z^n}{n!}$，该级数对任意复数$z$收敛。

1. $E(z)E(w)=E(z+w),E'(z)=E(z),E(n)=E(1+...+1)=\mathrm e^n$。
2. $E(\frac nm)^m=E(n)=\mathrm e^n$，故$\forall p\in\mathbb Q$，$E(p)=\mathrm e^p$。
3. $\forall x\in\mathbb R$，定义$E(x)=\sup\mathrm e^p,p\in\mathbb Q\land p\lt x$，可证$E(x)=\mathrm e^x$。

$\log x$的定义：$\mathrm e^x$在$\mathbb R$上严格单增且连续可导，存在反函数$L$，$E(L(y))=y,L(E(x))=x$。

1. $L'(E(x))=\frac1{E'(x)}=\frac1{E(x)}$，因此$L'(x)=\frac1x$。
2. $L(E(x)E(y))=L(E(x+y))=x+y$，故$L(uv)=L(u)+L(v)$。
3. $L(1)=0$，故$L(x)=\int_1^x\frac1tdt$，记为$\log x$。

指数函数的定义：

1. $E(L(x))=x$，故$E(nL(x))=x^n$。
2. $\forall p\in\mathbb Q$，$x^p=E(pL(x))=\mathrm e^{p\log x}$。
3. $\forall \alpha\in\mathbb R$，定义$x^\alpha=\sup\mathrm e^p,p\in\mathbb Q\land p\lt\alpha$，可证$x^\alpha=\mathrm e^{\alpha\log x}$。
4. 进一步有$(x^\alpha)'=\alpha x^{\alpha-1}$。

指数和对数函数的性质：

1. $\lim_{x\rightarrow+\infty}x^n\mathrm e^{-x}=0$。
2. $\lim_{x\rightarrow+\infty}x^{-\alpha}\log x=0$。



### 三角函数

三角函数的定义：$C(x)=\frac12(E(\mathrm ix)+E(-\mathrm ix)),S(x)=\frac12(E(\mathrm ix)-E(-\mathrm ix))$

1. $E(\mathrm ix)=C(x)+\mathrm iS(x)$。
2. $C(0)=1,S(0)=0,C'(x)=-S(x),S'(x)=C(x)$。
3. $\exists x_0$使$C(x_0)=0$，设$x_0$是满足$C(x_0)=0$的最小正数。
4. 定义$\pi=2x_0$，可得$C(\frac\pi2)=0,S(\frac\pi2)=1,E(\frac\pi2\mathrm i)=\mathrm i$，于是$E(\pi\mathrm i)=-1,E(2\pi\mathrm i)=1,E(z+2\pi\mathrm i)=E(z)$。
5. $\cos x=C(x),\sin x=S(x)$。

三角函数的蕴含性质：

1. $\mathrm e^z$有周期$2\pi\mathrm i$，$\sin,\cos$有周期$2\pi$。
2. $\mathrm e^{\mathrm ix},x\in[0,2\pi)$形成复坐标系的单位圆，弧长为$2\pi$。



## 3. 傅里叶级数

### 概念

形如$\frac{a_0}{2}+\sum_{n=1}^{+\infty}(a_n\cos nx+b_n\sin nx)$的级数称为**三角级数**。

设$f(x)$是以$2\pi$为周期的可积函数，则

1. $a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx$，$n=0,1,2,...$
2. $b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx$，$n=1,2,...$

称$a_n,b_n$为$f(x)$的**傅里叶系数**，以这些系数构成的三角级数称为$f(x)$的**傅里叶级数**，记为

$f(x)\sim\frac{a_0}2+\sum_{n=1}^{+\infty}(a_n\cos nx+b_n\sin nx)$。

1. $f(x)$为奇函数时，$a_n=0$，只含正弦项，称为**正弦级数**：
2. $f(x)$为偶函数时，$b_n=0$，只含余弦项，称为**余弦级数**：



周期$2l$的$f(x)$，傅里叶级数$f(x)\sim\frac{a_0}2+\sum_{n=1}^{+\infty}(a_n\cos\frac{n\pi x}{l}+b_n\sin\frac{n\pi x}{l})$，其中

1. $a_n=\frac1l\int_{-l}^{l}f(x)\cos\frac{n\pi x}{l}dx$，$n=0,1,2,\dots$；
2. $b_n=\frac1l\int_{-l}^{l}f(x)\sin\frac{n\pi x}{l}dx$，$n=1,2,\dots$。



### 收敛定理

设$f(x)$以$2\pi$为周期，在一个周期内

1. 连续或只有有限个第一类间断点；
2. 只有有限个极值点（分段单调）。

则$f(x)$的傅里叶级数收敛，且在连续点收敛于$f(x)$，在间断点收敛于$\frac{f(x-0)+f(x+0)}2$。
