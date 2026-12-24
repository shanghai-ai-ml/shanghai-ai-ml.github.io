---
layout: related-work
papers: [hugginggpt, easytool, graph-planning, taskbench, secom, empo2, hfd-tree, evoagent, multi-order, timi, weavebench, medcua, evalagent, marla]
area: ai-agents
lang: en
permalink: /ai-agents/related-work/
alternate_url: /zh/ai-agents/related-work/
title: How agents plan, learn, and work together
intro: A clinician can describe a research question without specifying a dataset, a model, or a sequence of experiments. What would it take for agents to fill in those steps, recover from mistakes, and produce a result the clinician can check?
---

## Turning a request into an executable plan

{% include research-illustration.html image="/img/related-work/agent-planning-tools.svg" alt="A speech bubble connects to a task dependency graph, which branches to search, code, and data-analysis tools." caption="An agent turns a request into a plan and selects tools for its subtasks." %}

HuggingGPT{% include research-citation.html id="hugginggpt" %} separates planning from execution. A language model breaks down a request and selects expert models by reading their descriptions. It then combines their outputs into a response. An agent can misunderstand a tool, or it can use the right tools in the wrong order.

EasyTool{% include research-citation.html id="easytool" %} addresses the first problem by distilling verbose documentation into concise instructions. Our graph-based planning research{% include research-citation.html id="graph-planning" %} addresses the second by representing subtasks and dependencies as a graph that a graph neural network can analyze. TaskBench{% include research-citation.html id="taskbench" %} evaluates task decomposition, tool selection, and parameter prediction separately, helping identify where a plan went wrong.

## Learning from attempts, including unsafe ones

{% include research-illustration.html image="/img/related-work/agent-memory-safety.jpg" alt="A small agent explores an unfamiliar environment while recalling earlier attempts and avoiding a hazard." caption="Past experience can guide exploration and help an agent avoid unsafe actions." %}

When a plan fails, the next attempt depends on what the agent remembers. SeCom{% include research-citation.html id="secom" %} groups conversations into coherent topics and compresses each segment to reduce noise during retrieval. EMPO²{% include research-citation.html id="empo2" %} asks how useful experience can survive even when retrieval is unavailable. It uses tips from earlier attempts to explore new actions, then combines on-policy and off-policy updates to learn from those attempts with and without the tips.

An action that looks harmless in isolation can lead to trouble several steps later. HFDTree{% include research-citation.html id="hfd-tree" %} compares alternative continuations from a shared interaction history. It combines evidence from past turns with downstream consequences to identify which choices contributed to unsafe outcomes.

## Choosing teammates and coordinating their decisions

{% include research-illustration.html image="/img/related-work/multi-agent-collaboration.jpg" alt="Distinct specialist AI agents collaborate around a shared financial analysis workspace." caption="Agents bring different expertise to a shared decision and coordinate their contributions." %}

Planning identifies what needs doing. EvoAgent{% include research-citation.html id="evoagent" %} asks who should do it. Starting with one agent, it uses crossover, mutation, and selection to generate a team with distinct specialties instead of requiring a designer to specify every role.

In finance, different tasks call for different kinds of coordination. In multi-order execution{% include research-citation.html id="multi-order" %}, agents share and revise intended actions before committing to an order. Trade in Minutes!{% include research-citation.html id="timi" %} separates the work by time scale: specialists analyze and refine strategies offline, leaving time-sensitive execution to lightweight programs.

## Checking the whole workflow

{% include research-illustration.html image="/img/related-work/agent-evaluation-medical-ai.jpg" alt="A medical researcher and an AI agent review abstract experiment results together at a research workstation." caption="Agents can be evaluated through realistic interfaces and use experiment results to refine medical-AI research." %}

Even a well-formed plan can fail when an agent encounters an unfamiliar interface. WeaveBench{% include research-citation.html id="weavebench" %} tests long tasks that span graphical interfaces, terminals, and other tools. MedCUA-Bench{% include research-citation.html id="medcua" %} isolates a different constraint: agents must navigate clinical workflows using screenshots alone. EvalAgent{% include research-citation.html id="evalagent" %} reverses the role of the agent, using simulated readers with persistent interests to evaluate news recommenders.

MARLA{% include research-citation.html id="marla" %} brings us back to the clinician’s question. It translates a research goal into smaller experiments with explicit checks, delegates implementation to code agents, and revises the plan when results reveal a problem. Here, evaluation happens during the work: each result informs what the team should try next.
