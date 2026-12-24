---
layout: related-work
papers: [hugginggpt, easytool, graph-planning, taskbench, secom, empo2, hfd-tree, evoagent, multi-order, timi, weavebench, medcua, evalagent, marla]
area: ai-agents
lang: zh-CN
permalink: /zh/ai-agents/related-work/
alternate_url: /ai-agents/related-work/
title: 智能体如何规划、学习与协作
intro: 临床医生提出一个研究问题时，未必能同时指定数据集、模型和实验步骤。智能体如何补全这些步骤，在出错后调整方案，最后交付一个可以检验的结果？
---

## 怎样把一句请求变成可执行的计划？

{% include research-illustration.html image="/img/related-work/agent-planning-tools.svg" alt="对话气泡连接到任务依赖图，再分支连接搜索、代码和数据分析工具。" caption="智能体把用户请求拆成子任务，再为各子任务选择工具。" %}

HuggingGPT{% include research-citation.html id="hugginggpt" %} 将规划与执行分开：语言模型拆解请求，阅读模型说明并选择合适的专家模型，再汇总各模型的输出。这种分工让我们能区分两类错误：智能体可能误解了工具的用法，也可能选对了工具却弄错了调用顺序。

针对前者，EasyTool{% include research-citation.html id="easytool" %} 将冗长的工具文档提炼为简明的操作说明。针对后者，基于图学习的规划方法{% include research-citation.html id="graph-planning" %}将子任务及其依赖关系表示成图，交给图神经网络分析。TaskBench{% include research-citation.html id="taskbench" %} 则分别评测任务拆解、工具选择和参数预测，帮助定位计划在哪一步出了问题。

## 一次尝试能为下一次留下什么？

{% include research-illustration.html image="/img/related-work/agent-memory-safety.jpg" alt="智能体探索陌生环境，同时回忆以往的尝试并绕开风险。" caption="过往经验既可引导探索，也能帮助智能体避免不安全的行动。" %}

计划失败后，智能体首先要能找回相关经验。SeCom{% include research-citation.html id="secom" %} 按话题切分长对话，再压缩片段，减少检索时的干扰。EMPO²{% include research-citation.html id="empo2" %} 进一步追问：如果下一次无法调用记忆，经验还能发挥作用吗？它先用以往尝试中总结的提示引导探索，再结合同策略与异策略更新，让智能体在保留和移除提示两种条件下都能从这些尝试中学习。

有些动作单独看并无问题，风险却会在几步之后显现。HFDTree{% include research-citation.html id="hfd-tree" %} 从相同的交互历史出发，比较不同选择带来的后续结果，结合此前的上下文，判断哪些步骤导致了不安全的结果。

## 谁来完成每一步，成员之间怎样协调？

{% include research-illustration.html image="/img/related-work/multi-agent-collaboration.jpg" alt="不同专业方向的 AI 智能体围绕共同的金融分析任务展开协作。" caption="智能体以各自的专业能力参与决策，并协调彼此的贡献。" %}

规划解决“做什么”，EvoAgent{% include research-citation.html id="evoagent" %} 则研究“谁来做”。它从单个智能体出发，通过交叉、变异和选择生成各有所长的团队，减少了逐一手工设计角色的需要。

金融场景展示了两种不同的协作方式。在多订单执行{% include research-citation.html id="multi-order" %}中，负责不同订单的智能体先交换各自打算采取的动作，经过多轮协调再执行。Trade in Minutes!{% include research-citation.html id="timi" %} 则按时间尺度分工：多个专业智能体离线分析和优化策略，把对时延敏感的执行环节交给轻量程序。

## 怎样检验整个工作流程？

{% include research-illustration.html image="/img/related-work/agent-evaluation-medical-ai.jpg" alt="医学研究人员与 AI 智能体在工作站上共同查看实验结果。" caption="智能体可在真实界面任务中接受评测，并利用实验结果改进医学 AI 研究。" %}

即使计划合理，智能体也可能在操作陌生界面时失败。WeaveBench{% include research-citation.html id="weavebench" %} 考察它能否在图形界面、终端和其他工具之间切换，完成长程任务。MedCUA-Bench{% include research-citation.html id="medcua" %} 则限制可用信息，要求智能体仅凭屏幕截图完成临床工作流。EvalAgent{% include research-citation.html id="evalagent" %} 让智能体从被评测者变为评测者，通过模拟具有持续阅读兴趣的用户，评估新闻推荐系统。

回到开头的临床研究问题，MARLA{% include research-citation.html id="marla" %} 将研究目标拆成可以逐项验证的实验，协调代码智能体实现方案，并在实验结果暴露问题时调整计划。评测由此贯穿整个研究过程：每次实验的结果都会影响团队下一步的选择。
