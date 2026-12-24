---
layout: related-work
area: ai-agents
lang: en
permalink: /ai-agents/related-work/
alternate_url: /zh/ai-agents/related-work/
title: How agents plan, learn, and work together
intro: A clinician can describe a research question without specifying a dataset, a model, or a sequence of experiments. What would it take for agents to fill in those steps, recover from mistakes, and produce a result the clinician can check?
---

## Turning a request into an executable plan

[HuggingGPT]({{ site.data.projects.hugginggpt.paper }}) separates planning from execution. A language model breaks down a request and selects expert models by reading their descriptions. It then combines their outputs into a response. This design exposes two distinct sources of error: an agent can misunderstand a tool, or it can use the right tools in the wrong order.

[EasyTool](https://openreview.net/forum?id=B9pxstB1tB) addresses the first problem by distilling verbose documentation into concise instructions. Our [graph-based planning research](https://openreview.net/forum?id=bmoS6Ggw4j) addresses the second by representing subtasks and dependencies as a graph that a graph neural network can analyze. [TaskBench](https://openreview.net/forum?id=bAxUA5r3Ss) evaluates task decomposition, tool selection, and parameter prediction separately, helping identify where a plan went wrong.

## Learning from attempts, including unsafe ones

When a plan fails, the next attempt depends on what the agent remembers. [SeCom](https://openreview.net/forum?id=xKDZAW0He3) groups conversations into coherent topics and compresses each segment to reduce noise during retrieval. [EMPO²]({{ site.data.projects.empo2.paper }}) asks how useful experience can survive even when retrieval is unavailable. It uses tips from earlier attempts to explore new actions, then combines on-policy and off-policy updates to learn from those attempts with and without the tips.

An action that looks harmless in isolation can lead to trouble several steps later. [HFDTree](https://openreview.net/forum?id=q4e7geBr2y) compares alternative continuations from a shared interaction history. It combines evidence from past turns with downstream consequences to identify which choices contributed to unsafe outcomes.

## Choosing teammates and coordinating their decisions

Planning identifies what needs doing. [EvoAgent]({{ site.data.projects.evoagent.paper }}) asks who should do it. Starting with one agent, it uses crossover, mutation, and selection to generate a team with distinct specialties instead of requiring a designer to specify every role.

In finance, different tasks call for different kinds of coordination. In [multi-order execution](https://arxiv.org/abs/2307.03119), agents share and revise intended actions before committing to an order. [Trade in Minutes!](https://openreview.net/forum?id=ROEwZAxqyS) separates the work by time scale: specialists analyze and refine strategies offline, leaving time-sensitive execution to lightweight programs.

## Checking the whole workflow

Even a well-formed plan can fail when an agent encounters an unfamiliar interface. [WeaveBench](https://arxiv.org/abs/2606.09426) tests long tasks that span graphical interfaces, terminals, and other tools. [MedCUA-Bench](https://openreview.net/forum?id=gC1m98w7cq) isolates a different constraint: agents must navigate clinical workflows using screenshots alone. [EvalAgent](https://dl.acm.org/doi/10.1145/3746252.3761127) reverses the role of the agent, using simulated readers with persistent interests to evaluate news recommenders.

[MARLA]({{ site.data.projects.marla.paper }}) brings us back to the clinician’s question. It translates a research goal into smaller experiments with explicit checks, delegates implementation to code agents, and revises the plan when results reveal a problem. Here, evaluation happens during the work: each result informs what the team should try next.
