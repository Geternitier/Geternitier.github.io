---
title: "微分方程"
description: "整理变量分离、全微分、降阶和欧拉方程的解法，讨论线性微分方程解的结构。"
date: 2026-12-07
category: math
tags: ["变量分离", "欧拉方程", "线性微分方程", "常系数方程"]
topic: "本科"
topicSlug: "undergraduate"
order: 7
slug: math-differential-equations
---

## 1. 定义

表示未知函数、未知函数的导数以及自变量之间的关系的方程称为**微分方程**。

1. 未知函数的最高阶导数的阶数称为微分方程的**阶**。
2. 未知函数为一元函数，称为**常微分方程**；未知函数为多元函数，称为**偏微分方程**。
3. 由未知函数及其导数线性表示的微分方程称为**线性微分方程**。
   - 形如$y^{(n)}+p_1(x)y^{(n-1)}+……+p_n(x)y=f(x)$。
   - 若$p_i(x)$为常数，称为$n$阶常系数线性微分方程。
   - 若$f(x)=0$，称为$n$阶齐次线性微分方程。
4. 代入未知函数，使得微分方程恒成立的函数称为**微分方程的解**。

   - 若$n$阶微分方程有解$y=\varphi(x,C_1,...,C_n)$，其中$C_1,...,C_n$为$\varphi$中$n$个独立的任意常数，称$y=\varphi(x,C_1,...,C_n)$为微分方程的通解。

   - 用隐函数的形式$\Phi(x,y;C_1,...,C_n)=0$给出的通解称为隐式通解，或通积分。

   - $n$阶微分方程的初始条件：给定$x_0$，$f(x_0)=a_0,f'(x_0)= a_1,...,f^{(n)}(x_0)=a_{n}$。



## 2. 一般微分方程的解

### 2.1 变量分离方程

形如$\frac{dy}{dx}=f(x)g(y)$的微分方程称为**变量分离方程**，其中$f(x),g(y)$为连续函数。

1. 若$g(y)\neq0$，原方程的隐式通解为$\int\frac{dy}{g(y)}=\int f(x)dx+C$。
2. 若存在$g(y_0)=0$，则$y_0$为方程的奇解，需要额外补充。

常用换元：

- $\frac{dy}{dx}=f(ax+by+c)$，令$u=ax+by+c$，代入得$\frac{du}{dx}=a+bf(u)$。
- $\frac{dy}{dx}=\varphi(\frac yx)$，令$u=\frac yx$，代入得$\frac{du}{dx}=\frac{\varphi(u)-u}x$。
- $\frac{dy}{dx}=f(\frac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}),a_1b_2-a_2b_1\neq0$，令$u=a_1x+b_1y+c_1,v=a_2x+b_2y+c_2$。



### 2.2 全微分方程

若存在可微函数$\lambda(x,y)$，使得$\mathrm d\lambda=P\mathrm dx+Q\mathrm dy$，则称$P\mathrm dx+Q\mathrm dy=0$为**全微分方程**，$\lambda(x,y)=C$即其隐式通解。

1. 若微分方程两边同乘可微函数后转化为全微分方程，该可微函数称为**积分因子**。
2. 对方程$P\mathrm dx+Q\mathrm dy=0$，若
   1. $\frac{\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}}Q=\phi(x)$，则方程具有积分因子$\mathrm e^{-\int\phi(x)\mathrm dx}$。
   2. $\frac{\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}}P=\varphi(y)$，则方程具有积分因子$\mathrm e^{\int\varphi(y)\mathrm dy}$。



### 2.3 降阶

1. 形如$y^{(n)}=f(x)$的微分方程：设$y_1=y^{(n-1)}$，$\frac{dy_1}dx=f(x)$，反复积分$n$次。
2. 形如$f(x,y',y'')=0$的微分方程：设$y'=p(x),y''=\frac{dp}{dx}$，求解后积分。
3. 形如$f(y,y',y'')=0$的微分方程：设$y'=p$，$y''=\frac{dp}{dy}\frac{dy}{dx}$，解得$p$，以$\frac{dy}{dx}=p$进而求解。



### 2.4 欧拉方程

形如$ax^2y''+bxy'+cy=f(x)$的方程称为欧拉方程，若$f(x)=0$，称为齐次欧拉方程。

基本方法：将$x=e^t$代入求解

齐次欧拉方程的解：设$y=x^m$代入

1. $am^2+(b-a)m+c=0$，解一元二次方程得$x=m_1,m_2$；
2. 若$m_1= m_2$，$y=(C_1+C_2\ln x)x^m$；
3. 若$m_1\ne m_2$且为实根，$y=C_1x^{m_1}+C_2x^{m_2}$；
4. 若$m_1=a+bi,m_2=a-bi$，$y=(C_1\cos(b\ln |x|)+C_2\sin(b\ln |x|))x^a$，



## 3. 线性微分方程的解

### 3.1 解的结构

1. $n$阶齐次线性微分方程的解空间构成$n$维线性空间。
   1. 即当$y_1(x),...,y_n(x)$是方程的$n$个线性无关解，它是解空间的一个基。
   2. 称$y=\sum_{i=1}^nC_iy_i(x)$为方程的通解，其中$C_1,...,C_n$是任意常数。
2. $n$阶非齐次线性微分方程：$F(x,y,...,y^{(n)})=y^{(n)}+\sum_{k=1}^np_k(x)y^{(n-k)}=f(x)$
   1. $y^*$是方程的一个特解，$Y=\sum_{i=1}^nC_iy_i(x)$为齐次通解，则方程的通解为$y^*+Y$。
   2. $y_1^*,y_2^*$是方程的两个特解，则$y_1^*-y_2^*$是齐次特解。
   3. 若$F(x,y,...,y^{(n)})=f_1(x)$有特解$y_1^*$，$F(x,y,...,y^{(n)})=f_2(x)$有特解$y_2^*$，则$F(x,y,...,y^{(n)})=f_1(x)+f_x(x)$有特解$y_1^*+y_2^*$。



### 3.2 一阶方程

$\frac{\mathrm dy}{\mathrm dx}+P(x)y=Q(x)$，其中$P,Q$为连续函数。

1. 齐次：当$Q(x)\equiv0$，变量分离得通解为$y=Ce^{-\int P\mathrm dx}$。
2. 非齐次：$y=\mathrm e^{-\int P\mathrm dx}(\int\mathrm e^{\int P\mathrm dx}Q\mathrm dx+C)$。
   1. 两边乘以$\mathrm e^{\int P\mathrm dx}$，即$\mathrm e^{\int P\mathrm dx}(y'+Py)=\mathrm e^{\int P\mathrm dx}Q$；
   2. 左边有$\mathrm e^{\int P\mathrm dx}(y'+Py)=(\mathrm e^{\int P\mathrm dx}y)'$；
   3. 两边积分，得$y=\mathrm e^{-\int P\mathrm dx}(\int e^{\int P\mathrm dx}Q\mathrm dx+C)$。



常用换元：

$\frac{\mathrm dy}{\mathrm dx}+P(x)y=Q(x)y^a$，其中$P,Q$为连续函数，$a\neq0,1$（伯努利方程）。

1. 当$y\neq0$，取$u=y^{1-a}$，化为$\frac{\mathrm du}{\mathrm dx}+(1-a)P(x)u=(1-a)Q(x)$。
2. 当$a\gt0$，$y=0$也是满足方程的解。



### 3.3 常系数方程

#### 齐次通解

常系数齐次线性微分方程：$y^{(n)}+\sum_{i=1}^np_iy^{n-i}=0$，$p_i$为常数。

1. 设$y=\mathrm e^{rx}$代入得$r^n+\sum_{i=1}^np_ir^{n-i}=0$，称为常系数齐次线性微分方程的**特征方程**。
2. 特征方程有$n$个根：
   1. 单实根$r$，对应解$y=\mathrm e^{rx}$。
   2. $k$重实根$r$，对应$k$个解$\mathrm e^{rx},x\mathrm e^{rx},...,x^{k-1}\mathrm e^{rx}$。
   3. 单复根$r=a+b\mathrm i$，对应解$\mathrm e^{rx}=\mathrm e^{ax}(\cos bx+\mathrm i\sin bx)$，取实部和虚部得2个解$\mathrm e^{ax}\cos bx,\mathrm e^{ax}\sin bx$。
   4. $k$重复根$r=a+b\mathrm i$，对应解$\mathrm e^{rx},x\mathrm e^{rx},...,x^{k-1}\mathrm e^{rx}$，取实部和虚部得$2k$个解$\mathrm e^{ax}\cos bx,...,x^{k-1}\mathrm e^{ax}\cos bx$和$\mathrm e^{ax}\sin bx,...,x^{k-1}\mathrm e^{ax}\sin bx$。
3. 特征根对应解的线性组合就是方程的齐次通解。



#### 非齐次特解

二阶常系数非齐次线性微分方程：$y^{(n)}+\sum_{i=1}^np_iy^{n-i}=f(x)$。

待定系数法：

1. $f(x)=P_m(x)e^{\mu x}$，其中$\mu$为实常数，$P_m(x)=\sum_{i=0}^ma_ix^{m-i}$为实系数多项式。

   方程有形如$y^*=x^k(A_0x^m+……+A_m)\mathrm e^{\mu x}$的特解，其中$k$为$\mu$是特征方程根的重数(当$\mu$不是特征根时，规定$k=0$)，而$A_0,...,A_m$为待定常数。

2. $f(x)=[A_s(x)\cos bx+B_t(x)\sin bx]\mathrm e^{ax}$，其中$a,b$为实常数，而$A_s(x),B_t(x)$为$x$的$s$次，$t$次实多项式，

   令$m=\max\{s,t\}$，则方程有形如$y^*=x^ke^{ax}[P_m(x)\cos bx+Q_m(x)\sin bx]$的特解，

   其中$k$为$a+b\mathrm i$是特征方程$F(\lambda)=\lambda^2+p\lambda+q=0$根的重数，$P_m(x),Q_m(x)$是关于$x$的$m$次多项式。

微分算子法：待补充
