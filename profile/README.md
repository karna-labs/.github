<img src="https://raw.githubusercontent.com/karna-labs/.github/main/brand/labs/icon-3d-512.png" width="96" height="96" alt="KARNA Labs">

# KARNA Labs

KARNA Labs builds **KARNA OS**: an operating system for phones, built on the
Linux kernel with a user space of its own. It is not Android and it is not
based on AOSP. Its assistant is a language model that runs on the device,
every app is confined and holds no permission until the person approves it,
and the interface is made first for the languages of India: English and the
22 scheduled languages. The name stands for Knowledgeable AI for Responsive
Needs & Assistance.

**Status: a developer preview that runs in an emulator.** It has never run
on a phone, and it is not ready for public use.

**Website:** [karna-labs.github.io/website](https://karna-labs.github.io/website/)
· **Licence:** Apache License 2.0

## Repositories

<img src="https://raw.githubusercontent.com/karna-labs/.github/main/brand/labs/icon-3d-512.png" width="56" alt="KARNA Labs" title="KARNA Labs"> <img src="https://raw.githubusercontent.com/karna-labs/.github/main/brand/os/icon-3d-512.png" width="56" alt="KARNA OS" title="KARNA OS"> <img src="https://raw.githubusercontent.com/karna-labs/.github/main/brand/core/icon-3d-512.png" width="56" alt="KARNA Core" title="KARNA Core"> <img src="https://raw.githubusercontent.com/karna-labs/.github/main/brand/apps/icon-3d-512.png" width="56" alt="KARNA Apps" title="KARNA Apps"> <img src="https://raw.githubusercontent.com/karna-labs/.github/main/brand/website/icon-3d-512.png" width="56" alt="KARNA Website" title="KARNA Website"> <img src="https://raw.githubusercontent.com/karna-labs/.github/main/brand/tools/icon-3d-512.png" width="56" alt="KARNA Tools (planned)" title="KARNA Tools (planned)"> <img src="https://raw.githubusercontent.com/karna-labs/.github/main/brand/ide/icon-3d-512.png" width="56" alt="KARNA IDE (planned)" title="KARNA IDE (planned)">

One K, one sun, a different material for each: gold for KARNA Labs, glazed ceramic for KARNA OS, obsidian for the core, blocks for the apps, a wireframe of light for the website, steel for the tools and neon for the IDE. The [brand kit](https://github.com/karna-labs/.github/tree/main/brand) has every file.


| Repository | What it holds | State |
|---|---|---|
| `karna` | The main repository: ties the others together, the roadmap, the project's documents | Private until the source opens |
| `core` | The system: image build, init, service bus, system services, the SDK for apps | Private until the source opens |
| `apps` | The eleven apps: Home, Settings, Notes, Clock, Calculator, Calendar, Contacts, Files, Gallery, Apps, Assistant | Private until the source opens |
| [`website`](https://github.com/karna-labs/website) | The website and its documentation pages | Public |
| [`.github`](https://github.com/karna-labs/.github) | This page, and the policies every repository shares | Public |
| `tools` | The `karna` command-line tool for app developers | Planned |
| `ide` | KARNA IDE, for building KARNA apps | Planned |

The licence is chosen. The source of `karna`, `core` and `apps` is being
prepared for public release.

## What exists today

Everything below runs in QEMU, on an Apple Silicon Mac or a Linux host.

- The project's own init, a service bus that checks a permission on every
  call, and system services written in Rust.
- Apps written in Flutter, each confined as its own Linux user with its own
  view of the files, processes and network, a system-call filter, and
  limits on its memory and processor time.
- Signed app packages, installed, updated and removed on a running device,
  and installed from the Downloads folder in the Apps app.
- Signed system updates, written to the other of two system slots and
  rolled back if they do not come up, applied by a developer command.
- A boot stage that starts only a system whose seal is good; the kernel
  then checks every block as it is read. Nothing checks the kernel and the
  boot stage yet.
- An on-device assistant that carries out commands in all 23 languages.
- The interface in 23 languages, with a keyboard for each of their 15
  scripts. Only English and Kannada have been reviewed; the other 21 are
  drafts awaiting review by native speakers.

## What comes next

**Next: tools for app developers.** All planned.

- **The `karna` command-line tool**: one command to create, build, sign,
  install and run an app, in place of today's separate scripts.
- **KARNA IDE**: project templates, an editor for an app's manifest and
  permissions, a translation editor for all 23 languages, live previews of
  screens by day and night in any language, one-step build and run in the
  emulator, and a device panel with logs and a bus inspector.
- An SDK reference, sample apps, ready-built emulator images, and
  continuous integration on every repository (`core` and `website` have
  it).

**Later: a phone and a store.** A reference phone with good mainline Linux
support, calls and messages, a camera, an app store, system updates over the
network (signed updates with rollback already work, applied by hand),
verified boot from the hardware up (the boot stage already verifies the
system it starts), and a security audit. All planned.

The [roadmap](https://karna-labs.github.io/website/docs/roadmap/) and
[the developer ecosystem](https://karna-labs.github.io/website/docs/ecosystem/)
pages give the full plan, item by item, with what is done.

## Taking part

- [Contribution guide](https://github.com/karna-labs/.github/blob/main/CONTRIBUTING.md)
- [Code of Conduct](https://github.com/karna-labs/.github/blob/main/CODE_OF_CONDUCT.md)
- [Security policy](https://github.com/karna-labs/.github/blob/main/SECURITY.md):
  report a vulnerability privately, never in a public issue.
