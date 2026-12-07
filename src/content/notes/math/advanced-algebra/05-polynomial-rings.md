---
title: "高等代数 · 多项式环"
description: "从一元多项式的代数结构切入，依次梳理整除、最大公因式和唯一分解。"
date: 2026-09-07
category: math
tags: ["高等代数","多项式","唯一分解"]
topic: "高等代数"
topicSlug: "advanced-algebra"
order: 5
slug: algebra-polynomial-rings
---

## 4.1 代数结构

### 整环

**环**$(R,+,\times)$是一个集合$R$与定义在该集合的代数运算$+,\times$，满足

1. $R$对$+$构成交换群。
2. $\times$结合律：$\forall f,g,h\in R,(f\times g)\times h=f\times(g\times h)$。
3. $\times$对$+$有左右分配律：
   - $\forall f,g,h\in R,(f+g)\times h=f\times h+g\times h$。
   - $\forall f,g,h\in R,f\times(g+h)=f\times g+f\times h$。

环称为**交换环**，当$\times$满足交换律，即$a\times b=b\times a$。

环称为**有单位元的环**，或**含1环**，当存在$1\in R$满足$\forall a\in R$有$1\times a=a\times1=a$。

**整环**：

1. 非零元$a\in R$称为$R$的**零因子**，当存在非零元$b\in R$使$ab=0$或$ba=0$。
2. 含$1\ne0$环$R$，$u\in R$称为**单元**，当存在$v\in R$满足$uv=vu=1$，$R$的单元集记为$R^\times$。
   1. $R^\times$的乘法构成群，域是所有非零元都为单元的含$1\ne0$交换环。
   2. 零因子一定不是单元，域不含零因子。
3. 无零因子的含$1\ne0$交换环称为**整环**。



### 形式定义

1. 数域$K$，任意$\boldsymbol a,\boldsymbol b\in K^{n+1}$，$\boldsymbol a=(a_0,a_1,...,a_n)$；
2. 某种代数$x,x^2,\dots,x^n$，$n\in\mathbb N$，设$\boldsymbol x=(1,x,x^2,\dots,x^n)$，称$x$为**不定元**；
3. 规定$x^0=1$，若满足：
   1. 对任意的$i,j=0,\dots,n$，$a_ix^j=x^ja_i$总成立；
   2. 对任意的$i,j=0,\dots,n$，$x^ix^j=x^{i+j}$；
   3. $\boldsymbol a\boldsymbol x=\boldsymbol b\boldsymbol x$当且仅当$\boldsymbol a=\boldsymbol b$，即$\boldsymbol x$线性无关。
4. 称$\boldsymbol a\boldsymbol x=a_nx^n+a_{n-1}x^{n-1}+\dots+a_1x+a_0$为$K$上的**一元多项式**。

形式概念：

1. 常用$f(x),g(x)$表示一元多项式，系数$\boldsymbol a=\boldsymbol 0$的多项式称为零多项式。
2. $a_0$称为**常数项**，$a_ix^i$称为$\boldsymbol i$**次项**，$a_n\ne0$，称$a_nx^n$为**首项**，$n$为$f(x)$的**次数**，记为$\mathrm{deg}f$。
3. 记$K$上所有一元多项式构成的集合为$K[x]$。

设$f(x)=\boldsymbol a\boldsymbol x,g(x)=\boldsymbol b\boldsymbol x$，规定**一元多项式的运算**：

1. 加法：$f(x)+g(x)=(\boldsymbol a+\boldsymbol b)\boldsymbol x$；
2. 乘法：$f(x)g(x)=\sum_{s=0}^{2n}(\sum_{i+j=s}a_ib_j)x^s$；

则$(K[x],+,\times)$满足：

1. $(K[x],+)$构成交换群，即一元多项式加法满足交换律和结合律，有零元和逆元；
2. $\times$结合律；$\times$对$+$分配律；$\times$交换律，有乘法单位元。

于是$(K[x],+,\times)$构成整环，称$K[x]$为$K$上的**一元多项式环**，其单元为任意非零$k\in K$。

**一元多项式环的通用性质**：

如果$K[x]$中有等式$f(x)+g(x)=h(x),f(x)g(x)=p(x)$，则对任意满足定义条件的代数$X$，都有$f(X)+g(X)=h(X),f(X)g(X)=p(X)$。

例如，矩阵$\boldsymbol A$可作为满足条件的代数代入，$f(\boldsymbol A)+g(\boldsymbol A)=h(\boldsymbol A),f(\boldsymbol A)g(\boldsymbol A)=p(\boldsymbol A)$。



## 4.2 唯一分解

### 整除

整环$R$，$a,b\in R$，若存在$q\in R$满足$a=qb$，称$b$**整除**$a$，记为$b|a$。

1. 称$b$是$a$的一个**因数**，$a$是$b$的一个**倍数**。
2. 整除的性质：
   1. 对任意$x\in R$有$x$整除$0$；
   2. 若$x$被$0$整除，那么$x=0$；
   3. $R$的单元整除任意$x\in R$。


整环$R$，$a,b\in R$，若$a|b$且$b|a$，则称$a$和$b$**相伴**，记为$a\sim b$。

1. 等价定义：$a\sim b$，当且仅当存在单位$u$使得$a=ub$。

整环$R$，$a,b,c\in R$，若$c|a$且$c|b$，称$c$是$a,b$的**公因数**。

1. 若$a,b$的公因数$d$对$a,b$的任意公因数$c$有$c|d$，称$d$为$a,b$的**最大公因数**，记为$\gcd(a,b)$。
2. 若$d_1=\gcd(a,b)$，那么$d_1\sim d_2$当且仅当$d_2=\gcd(a,b)$。
3. $\gcd$的乘法分配：$k\gcd(a,b)=\gcd(ka,kb)$。

整环$R$，$a,b\in R$，若$\gcd(a,b)=1$，称$a,b$**互素**或**互质**。

1. 若$a|bc$，且$\gcd(a,b)=1$，则$a|c$。
2. 若$a|c,b|c$，且$\gcd(a,b)=1$，则$ab|c$。
3. 若$\gcd(a,b)=1,\gcd(b,c)=1$，则$\gcd(a,b,c)=1$。

整环$R$，$a,b,m\in R$，若$a|m$且$b|m$，称$m$为$a,b$的**公倍数**。

1. 若$a,b$的公倍数$u$对$a,b$的任意公倍数$m$有$u|m$，称$u$为$a,b$的最小公倍数，记为$\mathrm{lcm}(a,b)$。
2. 若$u_1=\mathrm{lcm}(a,b)$，则$u_1\sim u_2$当且仅当$u_2=\mathrm{lcm}(a,b)$。
3. $\mathrm{lcm}$的乘法分配：$k\mathrm{lcm}(a,b)=\mathrm{lcm}(ka,kb)$。

**核心性质**：$\gcd(a,b)\cdot\mathrm{lcm}(a,b)\sim ab$。若$a,b$互素，则有$\mathrm{lcm}(a,b)\sim ab$。



### 欧氏整环

函数$N:R\rightarrow\mathbb N$且$N(0)=0$称为整环$R$上的**欧氏范数**。若$\forall a\ne0$有$N(a)\gt0$，称$N$是一个正范数。

若整环$R$上存在范数$N$，满足$\forall a,b\in R,b\ne0$，都存在$q,r\in R$，使得$a=qb+r$，且有$r=0$或$N(r)\lt N(b)$，则称$R$是**欧氏整环**，称$q$是**商数**，$r$是**余数**。

欧氏整环上具有**欧氏算法**（辗转相除法），即对$a,b\in R$，可以如下递归地求出最大公因数：

$$
\begin{aligned}
a &= q_0b+r_0\\
b &= q_1r_0+r_1\\
r_0 &= q_2r_1+r_2\\
\vdots\\
r_{n-2} &= q_nr_{n-1}+r_n\\
r_{n-1} &= q_{n+1}r_n
\end{aligned}
$$

欧氏算法求最大公因数的两个条件：

1. $\gcd(a,b)=\gcd(b,c)$；
2. 在欧氏整环上，$r_i$的欧氏范数单调递减，因此该过程会在**有限步**内停止。

由欧氏算法可得，欧氏整环有如下性质：

1. 任意两个非零元素都存在最大公因数。
2. 任意两个元素可以线性表示其最大公因数。
   - $a,b\in R$，存在$s,t\in R$满足$\gcd(a,b)=sa+tb$。
   - $a,b$互素，当且仅当存在$s,t\in R$满足$sa+tb=1$。
   - 反推欧氏算法，把$r_n$写成$a,b$的表达式即可得。
3. 由于$\gcd(a,b)\cdot\mathrm{lcm}(a,b)\sim ab$，最小公倍数也一定存在并可直接算得。



### 唯一分解整环

整环$R$，非零且非单位元$a\in R$，若存在两个**非单位**元$b,c\in R$使得$a=bc$，称$a$**可约**。

1. $\forall b\in R$，不可约元$a$满足$\gcd(a,b)=1$或$a|b$。
2. $a\in R$，称$a$为**素数**或者**质数**，当$\forall b,c\in R$，若$a$满足$a|bc$，则有$a|b$或$a|c$。
3. 素数一定不可约，不可约元不一定是素数。
4. 素数蕴含着唯一分解的性质，在下述的唯一分解整环中，不可约元就是素数。

整环$R$称为**唯一分解整环**，当任意非零、非单元的$r\in R$，都满足：

1. $r$可分解为有限个不可约数，$r=p_1p_2\dots p_n$，且有
2. 这样的分解在相伴意义上唯一，即若有$r=q_1q_2\dots q_m$，则有
   1. $n=m$；
   2. 可以重排下标，使得对每个$1\le i\le n$有$p_1\sim q_i$。

欧氏整环是唯一分解整环。



## 4.3 一元多项式

### 概念映射

一元多项式环是欧氏整环：

设$f,g\in K[x]$，且$g\ne0$，则存在**唯一**$h,r\in K[x]$，有$f=gh+r$，且$\mathrm{deg}(r)\lt\mathrm{deg}(g)$。

1. 若$r=0$，称$g$**整除**$f$，记为$g|f$，此时称$g$是$f$的一个**因式**，$f$是$g$的一个**倍式**。
2. 若$f|g$且$g|f$，称$f$和$g$**相伴**，记为$f\sim g$。$\forall x\in K,x\ne0$都是$K[x]$的**单元**。
3. 若$c|f$且$c|g$，称$c$为$f$和$g$的**公因式**；若公因式$d$被任意公因式$c$整除，称$d$为**最大公因式**。
   1. $\forall f,g\in K[x]$一定有最大公因式；
   2. $f$和$g$的任意两个最大公因式相伴，用首项$a_n$为1的多项式作代表，记为$\gcd(f,g)$；
   3. $f=gh+r$中，$c$是$f$和$g$的公因式当且仅当$c$是$g$和$r$的公因式；
   4. $\gcd(f,g)=d$，则存在$u,v\in K[x]$使得$d=uf+vg$。
4. $\gcd(f,g)=1$，称$f,g$**互素**。
5. $f|m$且$g|m$，称$m$为$f,g$的**公倍式**；若公倍式$u$整除任意公倍式$m$，称$u$为**最小公倍式**。
   1. $f,g\in K[x]$一定有最小公倍式；
   2. $f$和$g$的任意两个最小公倍式相伴，用首项$a_n$为1的多项式作代表，记为$\mathrm{lcm}(f,g)$；
6. $f\in K[x]$，若对$\forall g\in K[x]$有$\gcd(f,g)=1$或$f|g$，则称$f$为**不可约式**。
   1. $p\in K[x]$不可约，且$p|fg$，则$p|f$或$p|g$。
   2. 一次多项式不可约。
   3. 次数大于0的多项式可约当且仅当其能分解为两个低次多项式。




**综合除法**：

求$x-c$除$f(x)=\sum_{i=1}^na_ix^i,a_n\ne0$的商式和余式，

1. 存在唯一$h\in K[x]$使得$f=h(x-c)+r$，显然有$\mathrm{deg}(h)=n-1$；
2. 设$h(x)=\sum_{i=0}^{n-1}b_ix^i$，比较系数得$b_{n-1}=a_n$；
3. 系数递归式$a_s=-b_sc+b_{s-1},s=1,\dots,n-1$，于是$b_{s-1}=a_s+b_sc$；
4. 递归算得$b_{n-1},\dots,b_0$，$r=a_0+b_0c$，求出商式$h$和余式$r$。



### 因式和根

$K[x]$中任意非零次多项式可以在相伴意义上唯一地分解为有限多个不可约式的积，即

1. $f=ap_1^{r_1}p_2^{r_2}\dots p_n^{r_n}$，$f$是非零次多项式，$a$为$f$的首项系数，该式称为**标准分解式**。
2. $p_i$为非零次首1不可约式；
3. $r_i\in\mathbb N$为$p_i$的次数，也称**重数**，当$r_i\gt1$，称$p_i$为$r_i$重因式，简称**重因式**；

重因式和导数：

1. $p$是$f$的重因式当且仅当$p$是$f$和$f'$的公因式。
2. $f$有重因式当且仅当$f$和$f'$有非零次公因式。
3. $f$没有重因式当且仅当$f$和$f'$互素。

**根**：

$f\in K[x]$，若存在$c\in K$使得$f(c)=0$，称$c$是$f$在$K$的一个**根**。

1. 用$x-a$除$f(x)$的余式为$f(a)$，因此$x-a$是$f$的因式，当且仅当$a$是$f$的一个根。
2. 若$x-a$是$f$的单因式，称$a$为**单根**，若$x-a$是$f$的$k$重因式，称$a$为$k$**重根**。
   1. $n\gt0$次多项式最多有$n$个根，其中重根按重数计入。
   2. $f,g$都不超过$n$重，若有$n+1$个数$c_i\in K$满足$f(c)=g(c)$，则$f=g$。



### 唯一分解

**复系数**多项式唯一分解：

1. 非零次复系数多项式都有复根。
2. 次数大于1的复系数多项式都是可约的，因而复系数不可约式只有一次式。
3. 每个$n$次复系数多项式有$n$个复根。

$\forall f\in\mathbb C[x]$，$\mathrm{deg}(f)\gt0$，$f$可以唯一分解为有限个一次式的积，即

$f(x)=a_nx^n+\dots+a_1x+a_0=a(x-c_1)^{l_1}\dots(x-c_s)^{l_s}$。

当$a_n=a=1$，$\sum_{i=1}^na_ix^i=(x-c_1)(x-c_2)\dots(x-c_n)$，观察可得下述系数关系：

1. $a_{n-1}=-\sum_{i=1}^nc_i$；
2. $a_{n-2}=\sum_{1\le i\lt j\le n}c_ic_j$；
3. $\vdots$
4. $a_{n-k}=(-1^k)\sum_{1\le i_1\lt i_2\lt\dots\lt i_k\le n}c_{i_1}\dots c_{i_k}$；
5. $\vdots$
6. $a_0=(-1)^nc_1\dots c_n$。



**实系数**多项式唯一分解：

实系数不可约多项式有且仅有一次式和判别式为负的二次式。

$\forall f\in\mathbb R[x]$，$\mathrm{deg}(f)\gt0$，$f$可以如下分解：

$f(x)=a(x-c_1)^{r_1}\dots(x-c_s)^{r_s}(x^2+p_1x+q_1)^{k_1}\dots(x^2+p_tx+q_t)^{k_t}$。
