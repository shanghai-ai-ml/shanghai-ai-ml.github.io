---
layout: related-work
area: brain-inspired-ai
lang: en
permalink: /brain-inspired-ai/related-work/
alternate_url: /zh/brain-inspired-ai/related-work/
title: How neural rhythms and habits make learning more efficient
intro: A visual model can learn from the timing of neural oscillations, while a planner can learn from the way repeated actions become habits. We study where these biological ideas change the computation — in the connections between units, the way a sequence is encoded, or the choice of when to plan.
---

## How do connections and timing shape learning?

[CircuitNet]({{ site.data.projects.circuitnet.paper }}) puts feedforward, feedback, and lateral connections in a common architecture. This lets us compare how different circuit motifs affect learning across tasks. [KoPE]({{ site.data.projects.kope.paper }}) looks at a complementary property: how units coordinate their activity over time. It translates synchronization in the Kuramoto model into phase rotations in self-attention, improving how efficiently vision models use training data and parameters.

Efficiency also depends on what happens when conditions change. Our work on [stabilized supralinear networks](https://openreview.net/forum?id=fPX6A4us61) studies how a network switches coding strategies to balance cost and performance. Over longer periods, [research on plasticity](https://openreview.net/forum?id=pAhGjPOlwy) asks which architectural choices help a network keep learning as it encounters new tasks.

## How can a sequence of spikes carry a sense of time?

[SeqSNN](https://arxiv.org/abs/2402.01533) uses the temporal dynamics of spiking neurons for time-series forecasting. A challenge for other sequence tasks is how to tell a spiking network where an event occurs without abandoning spike-based computation.

[CPG-PE]({{ site.data.projects.cpg-snn.paper }}) borrows a mechanism that produces rhythmic activity in biological circuits. The resulting spike patterns mark positions in a sequence. Our [relative position encoding](https://openreview.net/forum?id=MDWJlTWZHH) addresses a different question for spiking Transformers: how far apart are two events? Where KoPE uses phase to coordinate units, these methods use timing to distinguish positions. [Online pseudo-zeroth-order training](https://openreview.net/forum?id=6ZietpbPoB) addresses the cost of learning itself by updating spiking networks without conventional backpropagation.

## When should a decision become a habit?

The same trade-off between efficiency and flexibility appears in behavior. Our [variational Bayes model]({{ site.data.projects.habit-goal-synergy.paper }}) describes a habit as an expectation about what to do in the current context. An explicit goal can revise that expectation. This gives habitual and goal-directed behavior a common representation and explains how both can influence the same decision.

Our [study of diffusion planners](https://openreview.net/forum?id=7BQkXXM8Fy) examines which design choices matter when generating a plan. [Habi](https://arxiv.org/abs/2502.06401) and [SAGE]({{ site.data.projects.sage.paper }}) tackle two different costs of acting on one. Habi learns a fast policy from a slower planner so familiar decisions need less computation. SAGE keeps the planner intact and learns to score transitions, helping it reject infeasible actions without retraining. The distinction is between learning when to rely on a practiced response and checking what a fresh plan proposes.
