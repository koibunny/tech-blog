+++
title = "Which of the 20+ projects on my E drive could I open source?"
linkTitle = "Auditing my E drive for open source"
description = "I reviewed my local projects for public release. Here are the criteria, three kinds of problems I found and the three groups I ended up with."
date = 2026-10-03
tags = ["Open Source","Project Review","Agent"]
categories = ["Engineering"]
+++

Once I had enough projects, my gut was a poor guide to which ones I could open source. It always told me, “This one should be fine.” Then I’d remember the `.env` file just as I was about to run `git push`.

I reviewed the whole E drive, applying the same criteria to each project and sorting the results into three groups. This post covers **the criteria and what turned up**. I’ve left the inventory itself out.

## Four questions to ask in order

The first answers can make the remaining questions irrelevant.

1. **Did I write this code?** If someone else wrote it, I can fork it or reference it. I can’t claim it as my own.
2. **Does the repository contain anything private?** I look for keys, real conversations, personal information and customer data.
3. **Can somebody else run it?** Common obstacles include hard-coded local paths, dependencies available only on my machine and a missing README.
4. **Can I explain what problem it solves?** A script whose purpose even I struggle to explain will become a lasting maintenance burden.

The first two are **stop conditions**. If either raises a concern, I hold the release regardless of the other answers. The last two become **tasks** I can finish before publishing.

{{< callout type="info" title="Why check for secrets before testing the setup?" >}}
Both problems can delay a release, but the cost differs dramatically. Exposing a key means rotating it, cleaning the history and notifying collaborators. A broken setup disappoints people, and a patch can fix it. That’s why I check for irreversible mistakes first.
{{< /callout >}}

## Three things I found

### 1. Real data next to source files

My WeChat digest tool had a perfectly shareable workflow. Its working folder also contained real group IDs, nicknames, Markdown chat logs and hundreds of group images. Those were **outputs from past runs** sitting right beside the code.

I moved the shareable parts into a separate `-share/` folder and added the chat archive to `.gitignore`. **Order matters.**

```text
Create .gitignore  →  git init  →  git add
```

Deleting a committed file leaves a copy in the history. Even after you rewrite the commits, you can’t remove the copies that others have already cloned.

### 2. Paths that work only on my machine

Here’s what my batch transcription script looked like.

```python
sys.path.insert(0, r"C:\Users\<username>\Documents\video-analysis\.analysis_tools\faster_whisper")
VIDEO_DIR = Path(r"E:\codex-project\highlights\footage")
```

It was convenient for me and unusable for everyone else. It also revealed my username and folder structure.

I can turn the paths into command-line arguments and supply sanitized sample input. I need to do this **before release**. Once people depend on the original interface, that simple fix becomes a breaking change.

### 3. Third-party code in my own folders

Some folders looked like my projects but were working copies of other repositories. They had the full upstream `.git` directory, license and commits from dozens of contributors. Publishing them under my name would misattribute their work.

A quick check is to **inspect the remotes and commit authors**.

```powershell
git -C <dir> remote -v
git -C <dir> log --format='%an <%ae>' | Sort-Object -Unique
```

I expect to see my name among the authors of my projects. A dozen unfamiliar email addresses alerted me to clones.

{{< callout type="warn" title="A subtler case — skills written by others" >}}
Several skill folders had a full `SKILL.md`, an MIT notice and a version number (`6.6.0`). They looked like material I’d organized for my knowledge base. In fact, I’d installed a third-party package.

I can **use**, **reference** and describe those skills while crediting the authors. The `license` and `metadata` fields were the giveaway. I wouldn’t put someone else’s version number on my own work.
{{< /callout >}}

## Three groups

Each project went into one group.

| Group | Criteria | What I did |
| --- | --- | --- |
| **A · Published or ready** | My code, no sensitive data, runs successfully | List it with a repository link |
| **B · Needs cleanup** | My code, but local paths or a missing LICENSE or README | Mark it in preparation and list the gaps |
| **C · Keep private** | Keys, real data, third-party code or a repository belonging to someone else | Keep it local and off the list |

I wrote down exactly why each project landed in C. Otherwise I’d repeat the review six months later, possibly reaching a different conclusion because I’d forgotten the reason.

### Examples from group C

- **Someone else’s repository.** A working copy with its upstream history and license stayed on my machine for reading and use.
- **Personal data.** For a real chat archive, the value was in its contents.
- **A one-off output.** One demo video project was a starter template and a single timeline. It contained little to reuse and would only add maintenance.
- **Credential files.** Access tokens, sessions and account settings belong outside the repository. Even an empty file can suggest to the next person that they should put real credentials there.

## What I learned

The number of projects worth publishing was about an order of magnitude smaller than the folder count. **The short list showed the filter was working.**

Next time I can reuse these criteria. I’ll check who owns each `remote`, who appears in the `log`, which paths are hard-coded and whether any generated files contain personal information.
