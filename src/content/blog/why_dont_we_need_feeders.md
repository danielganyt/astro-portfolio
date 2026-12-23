---
draft: true
title: 'Why don''t we need feeders'
description: 'A short note on what this blog is for and what to expect.'
pubDate: '23 Dec 2026'
---

TM1 came from a time when memory is expensive (it still is), when Manny Perez had little to work with but had ambitions for a future of multi-dimensionality in a spreadsheet. The need to plan definitely still exists today, albeit with many other alternative modern tools now to help finance professionals get their data and plan for their organizations future.

## Feeders are hard to maintain
Fundamentally, feeders tells the engine whether there is a result to be materialized, thereby expending memory should there be a feeder indicated.
This gives control to the modeller, but also creates the opportunity for a developer without business understanding to overfeed a model creating memory explosions.
Speaking of which, feeders can be difficult to maintain - without context a feeder like this is a guessing game into the past on why was this written in the first place.

['Revenue', 'Plan 1'] => ['Revenue', 'Plan 2', 'Department - Finance'];

## 



