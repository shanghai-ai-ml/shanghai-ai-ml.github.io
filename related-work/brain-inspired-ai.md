---
layout: related-work
papers: [circuitnet, kope, supralinear, plasticity, seqsnn, cpg-snn, relative-position, pseudo-zeroth, habit-goal-synergy, diffusion-planner, habi, sage]
area: brain-inspired-ai
lang: en
permalink: /brain-inspired-ai/related-work/
alternate_url: /zh/brain-inspired-ai/related-work/
title: How neural rhythms and habits make learning more efficient
intro: A visual model can learn from the timing of neural oscillations, while a planner can learn from the way repeated actions become habits. We study where these biological ideas change the computation — in the connections between units, the way a sequence is encoded, or the choice of when to plan.
---

## How do connections and timing shape learning?

{% include research-illustration.html image="/img/related-work/neural-circuits.jpg" alt="A network of neurons with distinct circuits exchanging synchronized oscillatory activity." caption="Connection patterns and neural synchronization offer complementary ways to shape learning." %}

CircuitNet{% include research-citation.html id="circuitnet" %} puts feedforward, feedback, and lateral connections in a common architecture so we can compare circuit motifs across tasks. KoPE{% include research-citation.html id="kope" %} looks at how units coordinate their activity over time. It translates Kuramoto synchronization into phase rotations in self-attention, helping vision models use data and parameters more efficiently.

Our work on stabilized supralinear networks{% include research-citation.html id="supralinear" %} studies how a network switches coding strategies to balance cost and performance. Over longer periods, our research on plasticity{% include research-citation.html id="plasticity" %} asks which architectural choices help a network keep learning as it encounters new tasks.

## How can a sequence of spikes carry a sense of time?

{% include research-illustration.html image="/img/related-work/spiking-sequences.jpg" alt="Interconnected biological neurons emit discrete spikes at different intervals to represent a temporal sequence." caption="Biologically inspired rhythms make temporal structure explicit in spiking networks." %}

SeqSNN{% include research-citation.html id="seqsnn" %} uses the temporal dynamics of spiking neurons for time-series forecasting. CPG-PE{% include research-citation.html id="cpg-snn" %} borrows a mechanism that produces rhythmic activity in biological circuits and uses the resulting spike patterns to mark sequence positions. Relative position encoding{% include research-citation.html id="relative-position" %} instead tells a spiking Transformer how far apart two events are. Where KoPE uses phase to coordinate units, these methods use timing to distinguish positions. Online pseudo-zeroth-order training{% include research-citation.html id="pseudo-zeroth" %} addresses the cost of learning by updating spiking networks without conventional backpropagation.

## When should a decision become a habit?

{% include research-illustration.html image="/img/related-work/habit-goal-decisions.jpg" alt="A person considers a familiar everyday action alongside a new goal as brain-inspired patterns connect thought to action." caption="Decision-making balances familiar habits with flexible, goal-directed planning." %}

Our variational Bayes model{% include research-citation.html id="habit-goal-synergy" %} describes a habit as an expectation about what to do in the current context. An explicit goal can revise that expectation, so habits and goals can inform the same decision.

Our study of diffusion planners{% include research-citation.html id="diffusion-planner" %} examines which design choices matter when generating a plan. Habi{% include research-citation.html id="habi" %} learns a fast policy from a slower planner so familiar decisions need less computation. SAGE{% include research-citation.html id="sage" %} keeps the planner intact and learns to score transitions, helping it reject infeasible actions without retraining.
