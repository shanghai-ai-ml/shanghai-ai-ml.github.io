---
layout: related-work
papers: [mmm, eeg-transfer, neurolm, eeg2video, gvg, egobrain, statenet, simsort]
area: bci
lang: zh-CN
permalink: /zh/bci/related-work/
alternate_url: /bci/related-work/
title: 从神经信号到感知与行动
intro: 一段神经信号能告诉我们，人在看什么、做什么吗？要回答这个问题，我们需要让不同条件下的记录可以相互比较，把信号与感知和行为对应起来，还要辨认出不同尺度上的关键事件。
---

## 电极布局和记录条件变了，模型还能用吗？

{% include research-illustration.html image="/img/related-work/eeg-transfer.jpg" alt="佩戴脑电帽的受试者、不同的电极布局以及共同呈现的脑信号模式。" caption="脑电表征需要适应不同的电极布局和时间尺度。" %}

不同数据集可能用不同布局来记录同一种活动。如果只按通道顺序读取信号，模型可能记住的是设备配置。MMM{% include research-citation.html id="mmm" %} 利用电极的空间位置，将不同的通道组合映射到统一布局，让多个数据集能够共同参与预训练。多尺度预训练研究{% include research-citation.html id="eeg-transfer" %} 则关注时间维度，学习脑状态在不同时间尺度上的变化。

即使信号能够对齐，不同任务需要的答案也各不相同。NeuroLM{% include research-citation.html id="neurolm" %} 让语言模型学习理解脑电，让同一个模型处理多种脑电任务。从脑电中，究竟能还原出哪些感知信息？

## 镜头之外，脑电还能告诉我们什么？

{% include research-illustration.html image="/img/related-work/eeg-perception-actions.svg" alt="脑电波形连接到共享表征后分成三支，分别表示视频重建、辅助图像训练和动作识别。" caption="连接脑电与视觉的三种方式：重建视频、借助辅助图像训练，或识别动作。" %}

EEG2Video{% include research-citation.html id="eeg2video" %} 从观看视频时的脑电中解码颜色、运动等视觉特征，再引导扩散模型重建短视频。生成式视觉引导研究{% include research-citation.html id="gvg" %} 则为没有视觉刺激的临床脑电生成辅助图像作为训练信号，借助多模态语言模型已有的视觉知识来理解脑电。这些图像并不代表受试者看到的画面。

EgoBrain{% include research-citation.html id="egobrain" %} 把问题反过来：当第一视角镜头已经拍下眼前的场景，脑电还能补充什么？通过同步记录脑电与视频，再用 Brain-TIM 融合两种信号，我们可以研究它们在识别日常动作时如何互补。

## 从一次发作到一个尖峰，如何识别关键事件？

{% include research-illustration.html image="/img/related-work/neural-events.jpg" alt="新生儿脑电记录场景与放大的神经元尖峰信号。" caption="神经事件的尺度从临床脑电癫痫发作延伸到单个神经元尖峰。" %}

捕捉短暂事件要求模型保留事件发生的时间和位置。STATENet{% include research-citation.html id="statenet" %} 联合分析多个脑电通道的空间分布及其随时间的变化，用于检测新生儿癫痫发作。

SimSort{% include research-citation.html id="simsort" %} 将类似的问题带到单个神经元的尺度，处理的是细胞外电生理记录。真实记录往往难以标明每个尖峰来自哪个神经元，仿真却能提供这一信息。借助仿真数据训练后，SimSort 无需重新训练就能在真实记录中检测尖峰并区分其来源。两项研究都在检验模型能否保留足够的时空细节，从背景活动中辨认出目标事件。
