---
layout: related-work
papers: [circuitnet, kope, supralinear, plasticity, seqsnn, cpg-snn, relative-position, pseudo-zeroth, habit-goal-synergy, diffusion-planner, habi, sage]
area: brain-inspired-ai
lang: zh-CN
permalink: /zh/brain-inspired-ai/related-work/
alternate_url: /brain-inspired-ai/related-work/
title: 从神经节律到习惯形成
intro: 神经元如何协调活动，脉冲如何表示时间，熟练的动作又为何不必每次都重新规划？我们从这三个问题出发，研究如何让模型减少计算开销，同时保留学习新任务和应对变化的能力。
---

## 神经元如何连接，又如何协调活动？

{% include research-illustration.html image="/img/related-work/neural-circuits.jpg" alt="相互连接的神经元组成不同回路，呈现同步振荡的神经活动。" caption="神经连接模式与活动同步为改进学习提供互补思路。" %}

CircuitNet{% include research-citation.html id="circuitnet" %} 把前馈、反馈和侧向连接放进同一架构，让我们能在多种任务中比较神经回路模体。如果说 CircuitNet 关注的是“谁与谁相连”，KoPE{% include research-citation.html id="kope" %} 关注的就是“相连的单元如何协调活动”。它将 Kuramoto 模型中的振荡同步转化为自注意力中的相位旋转，让视觉模型更有效地利用训练数据和参数。

稳定超线性网络{% include research-citation.html id="supralinear" %} 可以切换编码策略，在计算代价与任务表现之间取舍。把时间拉长，持续学习中的可塑性研究{% include research-citation.html id="plasticity" %} 则考察哪些架构能让网络在学过一系列任务后，仍然学得会新任务。

## 如何用脉冲表示先后与间隔？

{% include research-illustration.html image="/img/related-work/spiking-sequences.jpg" alt="相互连接的生物神经元以不同的时间间隔发放离散脉冲，表示一个时序。" caption="生物启发的节律让脉冲网络能够显式表示时间结构。" %}

SeqSNN{% include research-citation.html id="seqsnn" %} 利用脉冲神经元的时间动态预测序列变化。CPG-PE{% include research-citation.html id="cpg-snn" %} 借鉴产生生物节律的中央模式发生器，用有节律的脉冲模式标记序列位置。面向脉冲 Transformer 的相对位置编码{% include research-citation.html id="relative-position" %} 则回答两个事件相隔多远。与 KoPE 利用相位协调单元活动相比，这里利用时间结构区分序列位置。在线伪零阶训练{% include research-citation.html id="pseudo-zeroth" %} 则绕开传统反向传播，探索如何降低学习成本。

## 什么时候可以依靠习惯，什么时候需要重新规划？

{% include research-illustration.html image="/img/related-work/habit-goal-decisions.jpg" alt="一个人在熟悉的日常行动和新的目标之间思考，脑部活动连接想法与行动。" caption="决策需要在熟悉的习惯和灵活的目标导向规划之间权衡。" %}

变分贝叶斯模型{% include research-citation.html id="habit-goal-synergy" %} 描述了两者如何协同：习惯让我们根据当前情境预判下一步动作，明确的目标则可以修正这一预判。

扩散规划器的系统研究{% include research-citation.html id="diffusion-planner" %} 考察哪些设计会影响计划生成的质量。面对熟悉的情境，Habi{% include research-citation.html id="habi" %} 向较慢的规划器学习快速策略，减少反复规划的开销。面对新生成的方案，SAGE{% include research-citation.html id="sage" %} 评估状态转移的可行性，无需重新训练规划器就能筛选动作。
