---
title: "导数"
description: "梳理导数与微分、中值定理、洛必达法则、泰勒展开及曲线的几何性质。"
date: 2026-12-07
category: math
tags: ["微分", "拉格朗日中值定理", "洛必达法则", "泰勒展开", "曲率"]
topic: "本科"
topicSlug: "undergraduate"
order: 3
slug: math-derivatives
---

## 1. 导数和微分

### 1.1 导数

$f:[a,b]\rightarrow \mathbb R,t\neq x$且$t\in(a,b)$，

$\forall x\in[a,b]$，若$f'(x)=\lim_{t\rightarrow x}\frac{f(t)-f(x)}{t-x}$存在，则称$f$在$x$可导，记$f$在$x$的导数为$f'(x)$。

1. 若$f$在$[a,b]$每一点可导，则$f$在$[a,b]$可导。
2. 类似地，可以定义$f$在$(a,b)$的导数，此时$f'(a),f'(b)$是未定义的。
3. 对点的单侧邻域定义的导数称为单侧导数。
4. 一元实函数在某一点的导数存在，当且仅当其左导数和右导数存在且相等。



### 1.2 微分

$y=f(x),f:\mathbb R\rightarrow\mathbb R$在某一点$p$可导，$f'(p)=\lim_{x\rightarrow p}\frac{f(x)-f(p)}{x-p}$

1. $x\rightarrow p$时，$f(x)-f(p)=f'(p)(x-p)+\mathrm o(x-p)$。
2. 记自变量的增量为$\mathrm dx=x-p$。
3. 函数值的增量为$f(x)-f(p)$，记其中的线性部分为$\mathrm dy=f'(p)(x-p)$。
4. 称$f$在$p$可微，$\mathrm dy$为函数在$p$的微分，函数在$p$的导数$\frac{\mathrm dy}{\mathrm dx}$也称微商。
5. 函数在某一点可微与可导等价。



### 1.3 导数的性质

1. 可导函数的连续性：$f$在$x$可导，则$f$在$x$连续。
2. 函数运算的导数：$f,g$在$[a,b]$有定义且在$x\in[a,b]$可导，则有
   - $f+g$在$x\in[a,b]$可导，$(f+g)'(x)=f'(x)+g'(x)$
   - $fg$在$x\in[a,b]$可导，$(fg)'(x)=f'(x)g(x)+g'(x)f(x)$
   - $\frac fg$在$x\in[a,b]$可导（$g\neq 0$），$(\frac fg) '(x)=\frac{f'(x)g(x)-g'(x)f(x)}{g(x)^2}$
3. 参数方程的导数：$x=x(t),y=y(t)$，则$\frac{\mathrm dy}{\mathrm dx}=\frac{\mathrm dy}{\mathrm dt}\frac{\mathrm dt}{\mathrm dx}$，即$f'(x)=\frac{y'(t)}{x'(t)}$。
4. 复合函数的导数：$f$在$[a,b]$可导，$g$在$f([a,b])$可导，则$h(x)=g(f(x))$在$[a,b]$可导，且$\frac{\mathrm dh}{\mathrm  dx}=\frac{\mathrm dg}{\mathrm df}\frac{\mathrm df}{\mathrm dx}$，即$h'(x)=g'(f(x))f'(x)$。
5. 反函数的导数：可导函数$y=f(x)$的反函数存在，记为$x=\varphi(y)$，则$\frac{\mathrm dx}{\mathrm dy}=(\frac{\mathrm dy}{\mathrm dx})^{-1}$，即$\varphi'(y)=\frac1{f'(x)}$。
6. 高阶导数：$f^{(n)}(x)$称为$f$的$n$阶导数，$f^{(n)}(x)$存在，即$f^{(n-1)}$在$x$的某邻域可导。
   - 莱布尼茨公式$(uv)^{(n)}=\sum_{k=1}^n C_n^ku^{(n-k)}v^{(k)}$



## 2. 微分中值定理

### 2.1 中值定理

$f,g:[a,b]\rightarrow\mathbb R$在$[a,b]$连续，且在$(a,b)$可导，则

1. 存在$c∈(a,b)$，$f'(c)=\frac{f(a)-f(b)}{a - b}$。
2. 存在$c\in(a,b)$，使得$\frac{f'(c)}{g'(c)}=\frac{f(a)-g(b)}{g(a)-g(b)}$。

微分中值定理反映了可导函数局部的线性性质。



### 2.2 洛必达法则

$f,g:[a,b]\rightarrow\mathbb R$在$[a,b]$可导，$\forall x\in(a,b)$有$g'(x)\neq0$，$-\infty\leq a\leq b\leq+\infty$。设$\lim_{x\rightarrow a}\frac{f'(x)}{g'(x)}=A$，若

1. $x\rightarrow a$时，$f(x)\rightarrow0$且$g(x)\rightarrow 0$，或者
2. $g(x)\rightarrow+\infty$

则$\lim_{x\rightarrow a}\frac{f(x)}{g(x)}=A$。

洛必达法则使用的前提条件：

1. $\frac00$形或$\frac?\infty$形；
2. 求导后的极限存在。



### 2.3 泰勒展开式

$f:[a,b]\rightarrow\mathbb R$在$[a,b]n$阶可导，$x,t,x_0\in[a,b]$，$t$在$x$和$x_0$之间，有

$f(x)=f(x_0)+\frac{f'(x_0)(x-x_0)}{1!}+……+\frac{f^{(n-1)}(x)(x - x_0)^{n-1}}{(n-1)!}+\frac{f^{(n)}(t)}{n!}(x-x_0)^n$。

泰勒展开式用于将任意可导函数展开为幂级数。

常用泰勒展开式：

1. $\mathrm e^x=1+x+\frac1{2!}x^2+\frac1{3!}x^3+...+\frac1{n!}x^n+\mathcal o(x^n)$
2. $\ln(x+1)=x-\frac{x^2}2+\frac{x^3}3-...+\frac{(-1)^{n-1}}{n}x^n+\mathcal o(x^n)$
3. $(1+x)^a=1+ax+\frac{a(a-1)}{2!}x^2+\frac{a(a-1)(a-2)}{3!}x^3+...+\frac{a(a-1)...(a-n+1)}{n!}x^n+\mathcal o(x^n)$
   - $\frac1{1-x}=1+x+x^2+...+x^n+\mathcal o(x^n)$
   - $\frac1{1+x}=1-x+x^2+...+(-1)^nx^n+\mathcal o(x^n)$
4. $\sin x=x-\frac1{3!}x^3+...+\frac{(-1)^n}{(2n+1)!}x^{2n+1}+\mathcal o^{x^{2n+1}}$
5. $\cos x=1-\frac1{2!}x^2+\frac1{4!}x^4+...+\frac{(-1)^n}{(2n)!}x^{2n}+\mathcal o(x^{2n})$
6. $\tan x=x+\frac13x^3+\mathcal o(x^3)$
7. $\arcsin x=x+\frac16x^3+...+\frac{(2n-1)!!}{(2n)!!(2n+1)!!}2^{2n+1}+\mathcal o(x^{2n+1})$
8. $\arctan x=x-\frac13x^3+\dots+\frac{(-1)^n}{2n+1}x^{2n+1}+\mathcal o(x^{2n+1})$



## 3. 导数的几何应用

### 3.1 极值

$f:\mathbb R\rightarrow\mathbb R$，若在点$p$，$\exists\delta\gt0$使$\forall q\in N_\delta(p)$有$f(q)\leq f(p)$，称$p$为极大值点或局部极大值点。类似地可以定义极小值点。

极值点的蕴含性质：

1. 极值点的导数若存在，则其值为0。
2. 极值点判定的充分条件：
   1. $f$在$x_0$处可导，$f'(x_0)=0$且$\exists\delta\gt0$，当$x\in(x_0-\delta,x_0)$有$f'(x)\lt0$，$x\in(x_0,x_0+\delta)$有$f'(x)>0$，则$f$在$x_0$取极小值。类似地可判定极大值。
   2. $f$在$x$处$2n$阶可导，$f^{2n}(x)\neq0$，且对$m=1,2,...,2n-1$有$f^{(m)}(x)=0$。则
      1. 当$f^{2n}(x)\gt0$，$f$在$x$处取极小值；
      2. 当$f^{2n}(x)\lt0$，$f$在$x$处取极大值。



### 3.2 凹凸性和拐点

$f:\mathbb R\rightarrow \mathbb R$在区间$I$连续，$\forall x_1,x_2\in I$，

1. 若总有$f(\frac{x_1+x_2}2)\gt\frac{f(x_1)+f(x_2)}2$，称$f$为凸的；
2. 若总有$f(\frac{x_1+x_2}2)\lt\frac{f(x_1)+f(x_2)}2$，称$f$为凹的。
3. 函数凹的部分和凸的部分的分界点称为拐点。

当函数二阶可导，拐点即一阶导数的极值点。此时拐点的二阶导数为0，继承导数极值点的判别充分条件。凹函数的二阶导数大于0，凸函数的二阶导数小于0。

极值点和拐点的蕴含性质：

1. 二阶可导点不同时为极值点和拐点。
2. $f(x)=(x-a)^ng(x),g(x)\neq0\land n\gt1$，当$n$为偶，$a$为极值点，$n$为奇，$a$为拐点。
3. 多项式函数$f(x)=(x-a_1)^{n_1}...(x-a_k)^{n_k},n_i\gt0$，$k_1$为$n_i=1$的个数，$k_2$为$n_i$为偶数的个数，$k_3$为$n_i$是大于1的奇数的个数，则极值点有$k_1+2k_2+k_3-1$个，拐点有$k_1+2k_2+3k_3-2$个。



### 3.3 曲率和曲率半径

$y=f(x),f:\mathbb R\rightarrow \mathbb R$在区间$I$二阶连续可导，曲线光滑，则$\forall x\in I$，

1. 设$\alpha$为曲线在$(x,f(x))$的切线与$x$轴的夹角，于是$\tan\alpha=f'(x)$。
2. 设$s$为曲线从某点到$(x,f(x))$的长度，于是$\mathrm ds=\sqrt{1+f'(x)^2}\mathrm dx$。
3. 定义曲率$k$为$\alpha$关于$s$的导数绝对值，于是$k=|\frac{\mathrm d\alpha}{\mathrm ds}|$，计算可得曲率$k=\frac{|y''|}{(1+y'^2)^{\frac32}}$。
4. 曲率圆是与曲线在该点相切且曲率相同的圆，其半径即为曲率的倒数，$r=\frac1k$。



### 3.4 渐近线

铅直渐近线：$\lim_{x\rightarrow x_0^+}f(x)=\infty$或$\lim_{x\rightarrow x_0^-}f(x)=\infty$，则$x=x_0$为一条铅直渐近线。

水平渐近线：$\lim_{x\rightarrow+\infty}f(x)=y_1$或$\lim_{x\rightarrow -\infty}f(x)=y_1$，则$y=y_1$为一条水平渐近线。

斜渐近线：

1. $\lim_{x\rightarrow+\infty}\frac{f(x)}x=a_1,\lim_{x\rightarrow+\infty}(f(x)-a_1x)=b_1$，则$y=a_1x+b_1$为一条斜渐近线。
2. $\lim_{x\rightarrow-\infty}\frac{f(x)}x=a_1,\lim_{x\rightarrow-\infty}(f(x)-a_1x)=b_1$，则$y=a_1x+b_1$为一条斜渐近线。
