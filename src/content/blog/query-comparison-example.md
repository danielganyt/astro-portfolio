---
title: 'Example: showing a slow query next to its fix'
description: 'A draft that demonstrates the QueryCompare component.'
pubDate: 'Nov 01 2026'
draft: true
---

import QueryCompare from '../../components/QueryCompare.astro';

This post is a draft, so it is excluded from the list, the RSS feed, and the production build. Open it directly in dev to see how the layout renders, then copy the pattern into a real post.

The problem: a per-row correlated subquery to fetch each account's latest balance.

<QueryCompare before="4 min 12 s" after="0.8 s" note="Illustrative numbers. Replace with your own measurements, data size, and cache state.">
  <Fragment slot="before">
    ```sql
    SELECT a.AccountId,
           (SELECT TOP 1 b.Balance
            FROM   Balances b
            WHERE  b.AccountId = a.AccountId
            ORDER  BY b.AsOf DESC) AS LatestBalance
    FROM   Accounts a;
    ```
  </Fragment>
  <Fragment slot="after">
    ```sql
    WITH ranked AS (
        SELECT AccountId, Balance,
               ROW_NUMBER() OVER (PARTITION BY AccountId
                                  ORDER BY AsOf DESC) AS rn
        FROM   Balances
    )
    SELECT AccountId, Balance AS LatestBalance
    FROM   ranked
    WHERE  rn = 1;
    ```
  </Fragment>
</QueryCompare>

Then explain what changed and why. A plain code block still works for anything that is not a comparison:

```sql
CREATE INDEX IX_Balances_Account_AsOf
    ON Balances (AccountId, AsOf DESC)
    INCLUDE (Balance);
```
