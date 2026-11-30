# Security policy

> This copy is published in the organisation's public `.github`
> repository, so that it applies to every repository of KARNA Labs. The
> project's own copy is in the main `karna` repository. Paths below are
> given from the top of a clone of `karna`; `karna`, `core` and `apps` are
> private until the source opens.

## Supported versions

There is no release of KARNA OS, so there is no supported version.

The project is a developer preview that runs in an emulator. **Do not rely
on it to protect anything.** Nobody outside the project has reviewed its
security, and the images it builds are development images with an open root
console. Fixes are made on the `main` branch only.

## Reporting a vulnerability

**Report privately. Do not open a public issue, pull request or discussion
for a vulnerability**, and do not describe one in a comment.

Use GitHub's private vulnerability reporting. Open the **Security** tab of
a public repository of the project and choose **Report a vulnerability**:
today that is
[github.com/karna-labs/website/security](https://github.com/karna-labs/website/security).
Use it for a vulnerability in any part of KARNA OS, including the
repositories that are not public yet; once the repository the problem is
in is public, report it there. The report is visible to you and to the
maintainers and to nobody else. The code of every area listed under
[Scope](#scope) is in the core repository.

If you cannot use it, open an issue in that repository that says only that
you have a security report and need a private way to send it. Put no
details in it. The maintainers have not published a dedicated address for
security reports; if they do, it will be added here.

### What to include

- What an attacker can do, and what they need to start with: an installed
  app, a permission, a package file, the device in hand.
- The commit you tested (`git rev-parse HEAD` in the repository concerned,
  or `make status` at the top of the `karna` repository for all of them)
  and whether you tested in the emulator from an image you built.
- Steps that reproduce it, or a small program or package that shows it.
- The files and functions involved, if you know them.
- Whether anyone else knows about it, and whether you plan to publish.

### What to expect

The maintainers have not yet agreed response times, so none are promised
here. Targets will be published in this file when they are agreed.

What you can expect in the meantime:

- A maintainer reads the report and answers in the same private thread.
- You are told whether the maintainers could reproduce the problem and
  whether they consider it a vulnerability.
- The details stay private until a fix is on `main`, and the timing of any
  publication is discussed with you first.
- You are credited for the report if you want to be.

The project has no bounty programme.

## Scope

### What counts

A way to get past one of the protections the system claims to have. The
design documents say what each one promises; a behaviour that contradicts
them is a vulnerability.

| Area | Code | Examples |
|---|---|---|
| The bus and its permission checks | `core/services/karna-bus` | A call delivered to a service although the caller lacks the permission; a client taken for another identity; a client answering for a service it did not register; one client able to stall the broker or other clients. |
| The app manager and confinement | `core/services/karna-apps` (`src/confine/`, `src/launch.rs`, `src/grants.rs`) | An app that sees another app's data or code, shared files, settings or the PIN file; that sees or signals processes outside its own; that reaches the network without holding `network`; that gains a privilege; that makes one of the system calls the filter is documented to refuse; that holds a permission the person did not approve. |
| Package verification | `core/services/karna-pkg`, `core/services/karna-apps/src/install.rs` | A package installed although no trusted key signed it; a changed package that still verifies; a path in a package that writes outside the app's own directory; an install that takes over another app's directory or identity. |
| The boot stage and the seal | `core/services/karna-boot`, `core/services/karna-init/src/slots.rs` | A system started although its seal is not signed with the sealing key; a changed block of the running system that is still accepted when it is read from the disk; a slot on trial that is started more often than its tries although the boot record could be written. |
| System updates | `core/services/karna-pkg` (`src/system_update.rs`, `src/bin/karna-update.rs`) | An update applied although no update key signed it, or although it is not newer; an update that writes to the running slot; an update that leaves a half-written slot marked to be started. |
| The screen lock | `core/services/karna-system` | Unlocking, or changing or removing the PIN, without knowing it; getting around the wait after wrong PINs; the PIN written to a log or stored in a recoverable form other than the documented hash; anything of the person's shown while the screen is locked. |
| The storage service's paths and tokens | `core/services/karna-files` | A path that leads out of the shared root; a symbolic link that is followed; a token used by an app other than the one it was made for, or for another file or another mode; a file handed to an app the person did not choose it for. |
| The assistant's action checks | `core/services/karna-assistant` | The model's output causing an action outside the documented ones; an action carried out without passing the bus's permission check; an app using the assistant without `assistant.use`, reaching the engine directly, or reading another app's conversation. |

The paths are given from the top of the `karna` repository, where the core
repository is the folder `core/`. The same applies to anything else in the
project's repositories that lets an app or a person do what the documents
say they cannot.

A flaw in software the image is built from (the Linux kernel, the Buildroot
packages, the compositor, Flutter, the language model's engine) belongs
with that project. Tell us as well if the way KARNA OS configures or uses
it is what makes the flaw reachable.

### Known, and not a vulnerability report

These are documented limits of a developer preview. They are tracked in
`docs/ROADMAP.md` and in the "Not yet" sections of the
documents. Reports of them are not needed; ideas for closing them are
welcome as ordinary issues.

- **The developer console is open.** Development images give an
  unauthenticated root shell on the serial console and keep an SSH server
  for the developer's key. Root passes every permission check on the bus,
  can read every file and can delete the PIN file. Every image the
  project builds today is a development image.
- **Verified boot starts at the boot stage.** The boot stage starts only a
  system whose seal is signed with the sealing key, and the kernel checks
  every block of it as it is read. Nothing checks the kernel, its command
  line, the boot stage and the key it holds: in the emulator the host
  supplies them. An older sealed system can be put back by whoever can write the disks, and every
  image trusts the development sealing key of the checkout that built it.
- **System updates are applied by hand.** A signed system update is
  written to the slot that is not running, and the device falls back to the
  previous system when the new one does not come up. But updates are
  applied by root with a developer command, nothing delivers them over the
  network, and every image trusts the development update key of the
  checkout that built it. The kernel and the boot stage that chooses the
  slot are outside the slots and are not updated.
- **No disk encryption.** Data on the device, shared files included, is not
  encrypted. The screen lock keeps a person out of the interface and does
  nothing else: whoever can read the storage reads everything without the
  PIN, and the stored hash does not protect a PIN from someone who has the
  file.
- **The screen lock's other documented limits**: the wait after wrong PINs
  is worked out from the device's clock; a PIN file that cannot be read is
  set aside and the device starts with no PIN; the lock is drawn by the
  home screen.
- **No limit on disk space.** An app can fill the data partition, and
  nothing limits how much shared storage is used. Memory and processor time
  are limited: 512 MiB and two processors' worth for an app, 768 MiB for the
  home screen.
- **The system-call filter lists what is refused, not what is allowed.**
  Every other call reaches the kernel, and a refused call is not recorded.
- **An app holding `network`** is on the device's network with no further
  rule.
- **The compositor is an interim one** and treats every app that can
  connect to it alike.
- **What every app can see by design**: the read-only system image, general
  facts about the device in `/proc` and `/sys`, and the list of installed
  apps (`in.karna.apps list`).
- **Packages**: any trusted key can sign an update to any app; a development image trusts the
  developer key of the machine that built it.
- **Permissions are approved after installing**: in the Apps app, or when
  an app asks at the moment it needs one. A prompt is drawn by the Apps app
  over the app that asked, which keeps running underneath, and the interim
  compositor does not stop that app from drawing over it. `files.read` and
  `files.write` cover every shared file.
- **The bus has no time limit on calls**: a service that never answers
  leaves its caller waiting.
- **The assistant's command rules can take a sentence for a command.** The
  cases are listed in `core/docs/assistant.md`. The result is one of the
  documented actions (an app opened, the theme or the language changed)
  and nothing else.
- **Logs are kept in memory** and are lost on reboot.

If you are not sure which list a finding belongs to, report it privately
and say so.

## The design

The design documents are in the core repository.
`core/docs/security.md` describes how apps are
confined: what an app can see and reach, what it cannot, and what is not
confined yet. `core/docs/bus.md` describes identities,
permissions, the screen lock and the storage service;
`core/docs/packages.md` what the device checks
before it installs a package; and
`core/docs/assistant.md` how the assistant is kept
from acting outside its limits.
`core/docs/updates.md` describes the system slots, system
updates and verified boot.
