# AI Policy

*Last updated: 01.01.2027*

You may use AI tools to work on this project. What we ask is that you talk to
us before you write code, and that it is you we are talking to.

**In short:**

1. Agree on a plan with a maintainer before you open a pull request.
2. Write to us in your own words.
3. Understand every line you submit, and tell us where AI was involved.

## Why we have this policy

People used to ask whether a problem was worth solving, and how, before they
started. Those conversations caught wrong assumptions early, and they are how
contributors got to know the project.

Today it is easy to skip that step. An AI tool can turn an issue into a
plausible pull request in minutes, but reviewing it takes us as long as it
always did. Often the code solves the wrong problem, or solves it in a way that
does not fit the project. When we ask about it and get another AI-generated
answer, nobody in the conversation can explain the decision.

Code is no longer the scarce part of a contribution. Understanding the problem
is, so that is where we want to start.

## How to contribute a change

### 1. Start a discussion

Check the existing [issues](../../issues) and
[discussions](../../discussions) first. If nobody has raised the topic, open a
discussion. You do not need a finished solution. "I ran into this, is it worth
fixing?" is a good start.

### 2. Propose a plan

If you want to make the change yourself, describe your plan in the discussion.
Around 200 words is usually enough. Cover:

- **Problem:** What goes wrong or is missing, and who does it affect?
- **Approach:** What do you want to change, and where in the code?
- **Alternatives:** What else did you consider, and why did you decide against it?
- **Open questions:** What are you unsure about?

Here is a plan we could work with:

> Exports over about 50 MB fail for me because the whole file is built in
> memory. I'd like to write it in chunks instead. The change would stay inside
> the export module, and the public API would not change.
>
> I also thought about a configurable size limit, but that only hides the
> problem.
>
> I'm not sure what should happen to a half-written file if the export fails
> midway. Delete it, or leave it for debugging?

It is short, it comes from real use, and it is honest about what is still
unclear. A long document with headings for every eventuality is harder to
respond to, not easier.

### 3. Wait for the `accepted` label

Once we agree on a plan, a maintainer creates or updates an issue and labels it
`accepted`. Please wait for the label before you start on the code. We may
suggest a different approach, or decide that the change does not fit the
project. It is better for both sides to find that out before the work is done.

Comment on the accepted issue before you start, so two people don't do the same
work.

### 4. Open a pull request

Link the accepted issue and stick to the agreed plan. If you discover along the
way that the plan does not work, say so in the issue. That is normal, and we
would rather adjust the plan together than be surprised in review.

### When you can skip the plan

Open a pull request directly for:

- typos, broken links, and small documentation corrections
- obvious fixes of a few lines that don't change intended behavior

If you have to explain why it is obvious, start a discussion.

## Using AI for code

AI assistance is fine for exploring the codebase, writing code and tests, and
checking your own work. You remain the author, which means that you:

- have read and understood every line
- have run the change and tested it yourself
- can explain why it works and why you chose this approach
- have removed anything the plan does not need, such as unrelated refactoring
- have made sure that you are allowed to contribute the code under our license

Fully automated contributions, where no person has reviewed the result before it
reaches us, are not accepted.

### Disclosure

If AI wrote a meaningful part of the change, say so in the pull request. One
sentence is enough:

> I used Claude Code for the implementation and wrote the tests myself.

Autocomplete and spell checking don't need to be mentioned. Disclosure does not
count against you. It helps us decide where to look more closely.

## Talking to us

Please write discussions, issues, pull request descriptions, and review replies
yourself. Don't paste our questions into an AI tool and post its answer. We are
asking because we want to know what *you* think.

Short and imperfect is fine. So is "I don't know" or "the AI suggested this and
I'm not sure why". Both give us something to work with.

**Translation and grammar help are welcome.** You can also write in your own
language and add a machine translation. The thoughts should be yours; the
English doesn't have to be.

If you want to share AI output because it is useful, such as an analysis of a
crash, quote it, label it, and add what you concluded from it.

## Bug and security reports

Reproduce a problem yourself before you report it, and include the steps, the
version, and what actually happened. An AI tool claiming that a bug exists is a
reason to investigate, not yet a report.

The same applies to security issues. Report those privately, never in a public
issue or discussion.

## What happens if a contribution doesn't follow this policy

- **No accepted issue:** We close the pull request and point you here. This is
  not a judgment of you or your code. Start a discussion, and we can reopen the
  pull request if the plan is accepted.
- **You can't explain the change:** We close the pull request. We won't argue
  about whether AI was used, because what matters is whether someone
  understands the code.
- **Repeated disregard:** We may block accounts that keep ignoring this policy
  or flood the project with unreviewed output.

Maintainers can make exceptions. They follow the same rules on understanding,
testing, and disclosure, but may open pull requests without an accepted issue.

## New here?

You don't need to be an expert to contribute, and asking questions is not a
burden. We would much rather spend half an hour talking through an idea with you
than review a pull request that nobody can explain. Detailed bug reports,
feedback on other people's plans, and better documentation help us as much as
code does.
 