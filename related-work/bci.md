---
layout: related-work
papers: [mmm, eeg-transfer, neurolm, eeg2video, gvg, egobrain, statenet, simsort]
area: bci
lang: en
permalink: /bci/related-work/
alternate_url: /zh/bci/related-work/
title: From neural signals to perception and action
intro: What can we learn about a person’s experience from a neural recording? Our work separates three challenges — making recordings comparable, relating signals to what people see and do, and identifying events at the right scale.
---

## How can EEG models generalize across recordings?

{% include research-illustration.html image="/img/related-work/eeg-transfer.jpg" alt="A participant wearing an EEG cap, several electrode layouts, and brain-signal patterns represented together." caption="EEG representations must accommodate different electrode layouts and temporal scales." %}

Two datasets can record the same activity with different electrode layouts. A model that relies on channel order may learn the recording setup instead of the underlying activity. MMM{% include research-citation.html id="mmm" %} uses electrode geometry to map different channel sets onto a shared layout, making it possible to pretrain across datasets. Our multi-scale pretraining work{% include research-citation.html id="eeg-transfer" %} tackles the temporal counterpart by modeling how brain states change over different time scales.

Even with a common representation, each task can require a different kind of answer. NeuroLM{% include research-citation.html id="neurolm" %} treats EEG as a modality a language model can interpret, so that one model can address multiple EEG tasks. Which features of a person’s experience can we recover from the signal?

## What does EEG reveal beyond the camera view?

{% include research-illustration.html image="/img/related-work/eeg-perception-actions.svg" alt="An EEG waveform connects to a shared representation, with three branches for video reconstruction, proxy-image training, and action recognition." caption="Three ways to connect EEG and vision: reconstruct a clip, train with proxy images, or recognize actions." %}

EEG2Video{% include research-citation.html id="eeg2video" %} decodes features such as color and motion from EEG recorded during viewing and uses them to guide a diffusion model in reconstructing short clips. Generative Visual Grounding{% include research-citation.html id="gvg" %} gives images a different role. For clinical EEG with no visual stimulus, it generates proxy images as training signals so a multimodal language model can draw on its visual knowledge. These images are not reconstructions of what the person saw.

EgoBrain{% include research-citation.html id="egobrain" %} turns the question around. When a person performs a task, the camera already shows the scene. By synchronizing first-person video with EEG and combining both in Brain-TIM, we can study how the two signals complement each other in recognizing everyday actions.

## Which events matter, and at what scale?

{% include research-illustration.html image="/img/related-work/neural-events.jpg" alt="A neonatal EEG recording scene and a magnified view of individual neurons producing distinct spikes." caption="Neural events range from clinical EEG seizures to spikes from individual neurons." %}

Recognizing an action calls for context over time. Detecting a brief event requires a model to preserve its timing and location. STATENet{% include research-citation.html id="statenet" %} uses both the spatial patterns across EEG channels and their evolution over time to detect neonatal seizures.

SimSort{% include research-citation.html id="simsort" %} addresses a related problem using extracellular recordings. Simulations provide what real recordings rarely offer: the identity of the neuron that produced each spike. Training on these labeled examples lets SimSort detect spikes and identify their sources in real recordings without retraining. Both lines of work test whether the model retains the details needed to distinguish an event from the activity around it.
