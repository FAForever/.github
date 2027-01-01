# AI policy template

An optional template for FAForever repositories that receive many AI-generated
pull requests. Contributors agree on a plan with a maintainer before they write
code, and they talk to maintainers in their own words. Using AI to write code
remains allowed.

**Each repository's maintainers decide whether to use it.** Nothing in this
folder applies to a repository until you copy it there.

| File | Written for | Purpose |
|---|---|---|
| [AI_POLICY.md](AI_POLICY.md) | Contributors | Explains the process, the rules, and the reasons for them |
| [AGENTS.md](AGENTS.md) | AI tools | Tells agents to check for an accepted issue before they start |

## Is it a good fit?

It helps if you often review pull requests that solve the wrong problem, or
whose authors can't answer questions about them.

It also has a cost: someone has to respond to plans. If nobody has time for
that, contributors will wait on discussions instead of reviews. For a repository
with few outside contributions, you probably don't need it.

## Set it up

1. **Copy both files** into the root of your repository. If you already have an
   `AGENTS.md`, add the rules to it instead of replacing it.

2. **Create the label and enable Discussions.** With the GitHub CLI, run this
   inside your repository:

   ```sh
   gh label create accepted --description "Plan agreed, ready for a pull request"
   gh repo edit --enable-discussions
   ```

3. **Add a security contact.** The policy asks for private security reports but
   doesn't say where to send them. Link your `SECURITY.md` in the section "Bug
   and security reports".

4. **Link the policy** from your repository's own `CONTRIBUTING.md`:

   ```markdown
   ## Before you open a pull request
 
   Please agree on a plan with us first. Pull requests need an issue labeled
   `accepted`, except for typos and obvious small fixes. This applies with or
   without AI tools. See our [AI policy](AI_POLICY.md) for details.
   ```

   If your repository has no `CONTRIBUTING.md`, it may be using the
   organization's default. A new file replaces that default completely, so copy
   over anything you want to keep.

5. **Support Claude Code** if your contributors use it. It looks for `CLAUDE.md`,
   so create one with this single line:

   ```markdown
   @AGENTS.md
   ```

6. **Label existing issues** that are ready to be worked on. Otherwise, nobody
   can start on them under the new rules.

Decide what happens to pull requests that are already open. We suggest
reviewing them under the old rules.

## Use it day to day

- **Respond to plans early,** even if the answer is no. A short "this doesn't fit
  the project because ..." saves everyone time.
- **Add `accepted` only when the approach is clear,** not just because the bug is
  real. Summarize the agreed plan in the issue.
- **Write clear issues yourself.** Contributors will hand them to AI tools, and a
  vague issue leads to a vague pull request.
- **Don't debate whether something was written by AI.** You can rarely prove it.
  Ask the author to explain the change instead.

The template does not close pull requests by itself. When one has no accepted
issue, you can close it with a reply like this:

> Thanks for your interest in the project! We agree on a plan before we review
> code, and this pull request isn't linked to an accepted issue, so I'm closing
> it for now. Please start a discussion and tell us in your own words what
> problem you ran into and how you'd like to solve it. If we agree on the plan,
> we can reopen this. Our AI policy explains the details.

If the volume is still too high, GitHub can also limit how many pull requests a
person without write access may have open at the same time. You'll find this in
the repository settings.

## Adapt it

Once copied, the files are yours to change. Common adjustments:

- **No Discussions:** Let plans start as issues. Replace the references to
  discussions in both files, and keep the `accepted` label as the signal to
  start.
- **More exceptions:** Extend the list of changes that don't need a plan, for
  example translations or map data. Update both files so that they match.
- **Stricter AI rules:** Change the section "Using AI for code" in
  `AI_POLICY.md` and the matching rules in `AGENTS.md`.

Copies don't receive later changes to this template. Check back here
occasionally if you want to pick them up. If you find an improvement that would
help other repositories, please propose it here.
 