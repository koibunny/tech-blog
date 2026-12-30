+++
title = "Storyboard Analysis Scripts"
linkTitle = "Storyboard Tools"
description = "Expand storyboard tables into technical shot descriptions using duration, cast, setting, shot size, camera position, composition and movement."
date = 2026-10-02
weight = 50
[params]
  status = 'wip'
  stack = ['Python', 'PowerShell', 'faster-whisper']
  repo = ''
  demo = ''
+++

After I finish a storyboard, each shot still needs a **technical description**. Writing these by hand gets repetitive. A missing detail can go unnoticed until filming.

These scripts read the shot number, duration, cast, setting, shot size, camera position, composition and movement from a Markdown storyboard table and assemble descriptions in shot order.

## Rotate beats by shot number

I use `(shot number - 1) % 4` to choose one of four narrative beats. That keeps consecutive shots from following the same pattern.

```powershell
$phase = switch (($shotNo - 1) % 4) {
  0 { 'Establish the character in the space, then draw attention to the key object…' }
  1 { 'Bring a foreground prop into view, then shift direction clearly…' }
  2 { 'Pick up the previous action and let the character respond to it…' }
  3 { 'Show the preparation, then the main action and the direction of force…' }
}
```

The beats establish, guide, continue and exert force. The script **turns decisions already made into complete sentences**.

{{< callout type="info" title="Why use a script for this?" >}}
The fields, assembly order and rotation are fixed. Using a language model would introduce variation between runs and make every format change require another generation. A script gives me repeatable output.
{{< /callout >}}

## Transcription

`transcribe_batch.py` converts videos in the footage folder into timestamped JSON segments using the small faster-whisper model on CPU with int8 and VAD filtering. It skips completed files. Output names match each source so I can align dialogue to shots.

## Status

- [x] Parse storyboard fields and build descriptions
- [x] Rotate four beats
- [x] Batch transcription with completed files skipped
- [ ] Replace absolute paths with command-line arguments
- [ ] Package the scripts with a sanitized sample storyboard
- [ ] Validate missing fields before producing incomplete sentences

{{< callout type="warn" title="What still prevents a public release" >}}
I wrote these for my own machine. The footage, model and virtual environment paths are fixed. Comments and output include real asset names. Making paths configurable and preparing a sanitized example both take priority over adding a LICENSE.
{{< /callout >}}
