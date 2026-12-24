---
layout: related-work
area: bci
lang: en
permalink: /bci/related-work/
alternate_url: /zh/bci/related-work/
title: From neural signals to perception and action
intro: What can we learn about a person’s experience from a neural recording? Our work separates three challenges — making recordings comparable, relating signals to what people see and do, and identifying events at the right scale.
---

## How can EEG models generalize across recordings?

Two datasets can record the same activity with different electrode layouts. A model that relies on channel order may learn the recording setup instead of the underlying activity. [MMM](https://openreview.net/forum?id=hiOUySN0ub) uses electrode geometry to map different channel sets onto a shared layout, making it possible to pretrain across datasets. Our [multi-scale pretraining work](https://openreview.net/forum?id=GHdqwWT2Rp) tackles the temporal counterpart of this problem by modeling how brain states change over different time scales.

Even with a common representation, each task can require a different kind of answer. [NeuroLM]({{ site.data.projects.neurolm.paper }}) treats EEG as a modality a language model can interpret, so that one model can address multiple EEG tasks. This raises a more concrete question: which features of a person’s experience can we recover from the signal?

## What does EEG reveal beyond the camera view?

[EEG2Video]({{ site.data.projects.eeg2video.paper }}) starts with a viewer watching a video. It decodes features such as color and motion from EEG and uses them to guide a diffusion model in reconstructing short clips. [Generative Visual Grounding](https://openreview.net/forum?id=7Hlf4ThBes) gives images a different role. For clinical EEG with no visual stimulus, it generates proxy images as training signals so a multimodal language model can draw on its visual knowledge. These images are not reconstructions of what the person saw.

[EgoBrain]({{ site.data.projects.egobrain.paper }}) turns the question around. When a person performs a task, the camera already shows the scene. What does brain activity add? By synchronizing first-person video with EEG and combining both in Brain-TIM, we can study how the two signals complement each other in recognizing everyday actions.

## Which events matter, and at what scale?

Recognizing an action calls for context over time. Detecting a brief event requires a model to preserve its timing and location. [STATENet](https://arxiv.org/abs/2307.05382) uses both the spatial patterns across EEG channels and their evolution over time to detect neonatal seizures.

[SimSort]({{ site.data.projects.simsort.paper }}) addresses a related problem at the scale of individual neurons, using extracellular recordings rather than scalp EEG. Simulations provide a signal that real recordings rarely offer: the identity of the neuron that produced each spike. Training on these labeled examples lets SimSort detect spikes and identify their sources in real recordings without retraining. Both lines of work test whether the model retains the details needed to distinguish an event from the activity around it.
