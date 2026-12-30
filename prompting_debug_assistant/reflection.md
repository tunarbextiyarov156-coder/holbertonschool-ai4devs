# Reflection on AI-Assisted Debugging

## Introduction
This project tested how well an AI assistant (Claude) can diagnose and fix five small bugs in Python, JavaScript and Java. Each snippet had a stated intended behavior, and every fix was checked by running the code.

## AI Strengths
The easiest bugs were the missing parenthesis in `bug1.py` and the loop boundary in `bug4.java`. Both produced errors that pointed close to the cause. `bug2.js` raised no exception, but the requirement “18 or older” made the fix clear:

```diff
- if (age > 18) {
+ if (age >= 18) {
```

The AI also explained causes, not just changes, and offered alternatives that could be compared by testing.

## AI Weaknesses
No primary diagnosis was wrong, but not every suggestion was equally good. For `bug3.py`, one alternative was `products.get(product_name, "Not found")`. It stopped the crash, yet printed `Product found: NOT FOUND`. This was the clearest warning of the project: code that runs is not necessarily correct.

The hardest bugs were `bug3.py` and `bug5.js`, because the right answer depended on intent. In `bug5.js`, nothing crashed. The AI log noted that `sort()` “converts numbers to strings”, but noticing the problem required knowing which scores should rank highest.

## Human Role
Human input mattered mainly in defining what each program should do. Without the intended-behavior comments, an AI could not know whether age 18 should be accepted or what a missing product should display. Choosing between working fixes also required judgment about readability and hidden risks. For example, catching `AttributeError` worked but could conceal unrelated mistakes.

The fix logic needed no manual edits. That reflects these particular snippets, which were short, isolated and deliberately flawed, more than a general guarantee.

## Trust Level
I would place high trust in the AI for explaining familiar errors, and moderate trust in its fixes until they are tested. A confident explanation is not evidence. Assertions on boundaries, empty inputs and missing values provided that evidence.

## Conclusion
AI is most useful as a fast first reviewer in a debugging workflow. A good process is to share the code, the full error message and the intended behavior, then test the suggestion before accepting it. I did not time a manual approach, so I cannot measure the speed gain. My impression is that AI helps most with explanation and documentation, while verification still takes deliberate effort. In real projects, bugs often span several files, depend on data or appear only sometimes. There, I would expect to provide much more context and rely more heavily on logs, debuggers and my own understanding of the system.