---
layout: related-work
area: brain-inspired-ai
lang: zh-CN
permalink: /zh/brain-inspired-ai/related-work/
alternate_url: /brain-inspired-ai/related-work/
title: 从神经节律到习惯形成
intro: 神经元如何协调活动，脉冲如何表示时间，熟练的动作又为何不必每次都重新规划？我们从这三个问题出发，研究如何让模型减少计算开销，同时保留学习新任务和应对变化的能力。
---

## 神经元如何连接，又如何协调活动？

[CircuitNet]({{ site.data.projects.circuitnet.paper }}) 把前馈、反馈和侧向连接放进同一架构，让我们能在多种任务中比较不同神经回路模体对学习的影响。如果说 CircuitNet 关注的是“谁与谁相连”，[KoPE]({{ site.data.projects.kope.paper }}) 关注的就是“相连的单元如何协调活动”。它将 Kuramoto 模型中的振荡同步机制转化为自注意力中的相位旋转，让视觉模型更有效地利用训练数据和参数。

环境变化时，网络还需要调整自身。在较短的时间尺度上，[稳定超线性网络](https://openreview.net/forum?id=fPX6A4us61)可以切换编码策略，在计算代价与任务表现之间取舍。把时间拉长，[持续学习中的可塑性研究](https://openreview.net/forum?id=pAhGjPOlwy)则考察哪些架构设计能让网络在学过一系列任务后，仍然学得会新任务。

## 如何用脉冲表示先后与间隔？

[SeqSNN](https://arxiv.org/abs/2402.01533) 利用脉冲神经元自身的时间动态预测序列的后续变化。将脉冲网络用于更广泛的序列任务时，一个关键问题是：如何让网络知道某个事件出现在什么位置，同时保留脉冲计算的特点？

[CPG-PE]({{ site.data.projects.cpg-snn.paper }}) 借鉴生物神经回路中产生节律的中央模式发生器，用有节律的脉冲模式标记序列位置。面向脉冲 Transformer 的[相对位置编码](https://openreview.net/forum?id=MDWJlTWZHH)则回答另一个问题：两个事件相隔多远？与 KoPE 利用相位协调不同单元的活动相比，这里利用时间结构区分序列位置。除了改进编码，我们还用[在线伪零阶训练](https://openreview.net/forum?id=6ZietpbPoB)绕开传统反向传播，探索如何降低脉冲网络的学习成本。

## 什么时候可以依靠习惯，什么时候需要重新规划？

效率与灵活性的矛盾也体现在行为决策中。我们用[变分贝叶斯模型]({{ site.data.projects.habit-goal-synergy.paper }})描述两者如何协同：习惯让我们根据当前情境预判下一步动作，明确的目标则可以修正这一预判。两种行为由此能够在同一个模型中共同影响决策。

[扩散规划器的系统研究](https://openreview.net/forum?id=7BQkXXM8Fy)考察哪些设计会影响计划的生成质量。[Habi](https://arxiv.org/abs/2502.06401) 和 [SAGE]({{ site.data.projects.sage.paper }}) 则分别处理执行时的两个难点。面对熟悉的情境，Habi 向较慢的规划器学习快速决策策略，减少反复规划的开销。面对新生成的方案，SAGE 学习评估状态转移的可行性，无需重新训练规划器就能筛选动作。前者让熟练的决策更快，后者让新计划中的动作更可靠。
