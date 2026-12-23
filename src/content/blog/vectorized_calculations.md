---
title: 'Vectorized Calculations'
description: 'A short note on what this blog is for and what to expect.'
pubDate: '23 Dec 2026'
---

To achieve performance gains for user-modelled formulas a few months ago, i began to review performance gains via vectorized operations in c#.

## Vectorized vs Scalar Operations

Suppose I am calculating Revenue - Expense across the span of 8 months.

  Profit = Revenue - Expenses 
 
  Across eight months. 
 
               Jan   Feb   Mar   Apr   May   Jun   Jul   Aug 
 
  Revenue      100   200   300   400   500   600   700   800 
  Expenses      60   120   180   240   300   360   420   480 
  ────────────────────────────────────────────────────────── 
  Profit        40    80   120   160   200   240   280   320

Assuming a sorted array, traditionally i would expect coding like these:

  for(var i = 0; i < 8; i++) {
    profit[i] = revenue[i] - expenses[i];
  }

This would have required the machine to take 8 different instructions assuming scalar machine code.

  Step 1     100 -  60 =  40     Jan 
  Step 2     200 - 120 =  80     Feb 
  Step 3     300 - 180 = 120     Mar 
  Step 4     400 - 240 = 160     Apr 
  Step 5     500 - 300 = 200     May 
  Step 6     600 - 360 = 240     Jun 
  Step 7     700 - 420 = 280     Jul 
  Step 8     800 - 480 = 320     Aug 
 
We save time by allowing the machine to execute one set of instructions across multiple data i.e.  SIMD — Single Instruction, Multiple Data (SIMD)
Where possible, we'd want to execute these commons in as little steps as possible compared to how we would have thought to do this traditionally.
This is only possible once we have identified common factors within your business case, a usual one being common logic applied across time.

## Vectorized Operations in C#

At least in C#, could we have done this instead?

double[] a = { 100, 200, 300, 400 };
double[] b = { 60, 120, 180, 240 };

var result = a - b;

No, we would get a compliation error. Though it would have been a valid vectorized numpy operation in python.

We would have to do this to achieve a vectorized result in c#.

 using System.Numerics; 
 
  var a = new Vector<double>(100); 
  var b = new Vector<double>(60); 
 
  var result = a - b;


Eight months of data may seem insignificant. However, in a multidimensional financial modelling engine, the same formula may be evaluated across millions of combinations of products, entities, scenarios and time periods.

Consider the number of arithmetic instructions required.

| Calculations | Scalar | 128-bit SIMD | 256-bit SIMD | 512-bit SIMD |
|---:|---:|---:|---:|---:|
| 8 | 8 | 4 | 2 | 1 |
| 1,000 | 1,000 | 500 | 250 | 125 |
| 1 million | 1M | 500K | 250K | 125K |
| 100 million | 100M | 50M | 25M | 12.5M |
| 1 billion | 1B | 500M | 250M | 125M |
| Instruction reduction | 0% | 50% | 75% | 87.5% |

 These figures assume fully populated vector groups without scalar remainders. 
 
## Does this mean my application becomes four times faster? 
 
Unfortunately, performance improvements rarely scale so cleanly. 
 
  Our processor still needs to: 
    Read revenue values from memory. 
    Read expense values from memory. 
    Perform the subtraction. 
    Write the resulting profit values back into memory.


While SIMD reduces the number of arithmetic instructions required, the amount of data moving through memory remains unchanged. As arithmetic becomes increasingly efficient, memory bandwidth may become the next bottleneck. This brings us to another important consideration in performance engineering — how we store, access and move data through memory