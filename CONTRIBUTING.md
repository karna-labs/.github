# Contributing to KARNA OS

> This copy is published in the organisation's public `.github`
> repository, so that it applies to every repository of KARNA Labs. The
> project's own copy is in the main `karna` repository. Paths below are
> given from the top of a clone of `karna`; `karna`, `core` and `apps` are
> private until the source opens.

KARNA OS is a mobile operating system built on the Linux kernel with its own
user space: its own init, a service bus that checks a permission on every
call, system services, and apps. It contains no AOSP, no Android runtime and
no Android HAL.

**The project is a developer preview that runs in an emulator.** Everything
described in the core repository's README (`core/README.md`) runs in QEMU on
an Apple Silicon Mac or a Linux host. Nothing has run on a phone. That
README's Not yet (`core/README.md`) section lists what is missing, and
`docs/ROADMAP.md` lists what is planned.

The project is several repositories. This guide is in the main one, `karna`,
which holds the others as submodules in the folders `core/`, `apps/` and
`website/`. Every path and command in this guide is given from the top
folder of a clone of `karna` made with its submodules, as the
README (`README.md`) describes.

Contributions of every size are welcome. One corrected word in one
translation is a contribution, and so is a report that a command in a
README did not work on your machine.

Please read [Licensing of contributions](#licensing-of-contributions) before
you put time into a pull request. The project is licensed under the Apache
License, Version 2.0, and what you contribute is accepted under the same
licence.

Everyone taking part is expected to follow the
[Code of Conduct](CODE_OF_CONDUCT.md). Security problems are reported
privately, as [`SECURITY.md`](SECURITY.md) describes, never in a public
issue.

## Contents

- [Which repository a change belongs in](#which-repository-a-change-belongs-in)
- [Ways to contribute without building the system](#ways-to-contribute-without-building-the-system)
- [Setting up, building, running and testing](#setting-up-building-running-and-testing)
- [How the repositories are organised](#how-the-repositories-are-organised)
- [Conventions](#conventions)
- [Workflow](#workflow)
- [What will not be accepted](#what-will-not-be-accepted)
- [Licensing of contributions](#licensing-of-contributions)
- [Where to ask questions](#where-to-ask-questions)

## Which repository a change belongs in

| A change to | Belongs in |
|---|---|
| A system service, the init, the app manager, or the bus and its protocol | `core` |
| The image: the Buildroot packages, the kernel configuration, the files laid over the root file system | `core` |
| The SDK (`karna_sdk`) and the shared interface package (`karna_ui`), with the texts every app shares | `core` |
| The build, run and test scripts, and the technical documents in `core/docs/` | `core` |
| An app, its translations, or its names in its manifest | `apps` |
| The site and its documentation pages | `website` |
| A document of the project as a whole (this guide, the Code of Conduct, the security policy, how the project is run), the roadmap, the Makefile and scripts at the top, or the versions that work together | `karna` |
| The organisation's profile page, or its copy of this guide, the Code of Conduct or the security policy (change the copy in `karna` with it) | `.github` (the folder `org/`) |

A pull request goes to the repository that holds the files it changes. A
change that needs files in more than one of them is made as
[A change that spans repositories](#a-change-that-spans-repositories)
describes. `docs/REPOSITORIES.md` gives each
repository's boundary in full.

The issue forms this guide names (*Bug report*, *Feature request* and
*Translation*) and the pull request template are in the core repository.
The other repositories have none of their own yet: in an issue or a pull
request opened there, give the same facts in your own words.

## Ways to contribute without building the system

The first build takes one to two hours and tens of gigabytes of disk. None
of the following needs it.

### Review and correct a translation

This is the most valuable first contribution.

The interface exists in 23 languages: English and the 22 scheduled languages
of India. Only English and Kannada were written by hand. The other 21 have
not been read by a native speaker, and nine of them (Santali, Bodo, Dogri,
Kashmiri, Manipuri, Maithili, Konkani, Sindhi, Sanskrit) are drafts. If you
read one of these languages well, you can tell us what is wrong, awkward or
unnatural, and nobody in the project can do that for you.

| Code | Language | Code | Language | Code | Language |
|---|---|---|---|---|---|
| `en` | English | `kok` | Konkani | `sa` | Sanskrit |
| `as` | Assamese | `mai` | Maithili | `sat` | Santali |
| `bn` | Bengali | `ml` | Malayalam | `sd` | Sindhi |
| `brx` | Bodo | `mni` | Manipuri | `ta` | Tamil |
| `doi` | Dogri | `mr` | Marathi | `te` | Telugu |
| `gu` | Gujarati | `ne` | Nepali | `ur` | Urdu |
| `hi` | Hindi | `or` | Odia | | |
| `kn` | Kannada | `pa` | Punjabi | | |
| `ks` | Kashmiri | | | | |

**Where a language's texts are.** Each app and the shared interface package
keeps one file per language, named by the language's code:

| Path | Repository | What it holds |
|---|---|---|
| `apps/<app>/lib/l10n/<code>.dart` | `apps` | The texts of one app, for each of the eleven apps in `apps/`. |
| `core/packages/karna_ui/lib/src/l10n/<code>.dart` | `core` | The texts every app shares: Back, Home, the names of the days and the months. |

So Hindi, for example, is twelve files: `apps/karna_notes/lib/l10n/hi.dart`,
`apps/karna_settings/lib/l10n/hi.dart` and so on, and
`core/packages/karna_ui/lib/src/l10n/hi.dart`. The first eleven are in the
apps repository and the twelfth is in the core repository, so a correction
that touches both is two pull requests.

Three more places hold text in every language:

- `apps/<app>/manifest.json`: the app's name on the home screen, under
  `names`, by language code.
- `core/services/karna-assistant/src/vocabulary.rs` and
  `core/services/karna-assistant/src/replies.rs`: the words the assistant
  recognises in a command (open, theme, dark, light, language and so on) and
  the fixed sentences it answers with.
  `core/docs/assistant.md` explains how the words
  are matched.
- `core/packages/karna_ui/lib/src/languages.dart`: each language's own name,
  as the language chooser shows it.

**How a text is keyed.** A text is identified by its English. In each folder,
`en.dart` lists every English text, and a language file gives the
translation of each one:

```dart
/// Hindi.
const hi = <String, String>{
  'Delete note?': 'नोट मिटाएँ?',
  'New note': 'नया नोट',
  'Saved as {name}': '{name} नाम से सेव हो गया',
};
```

The left side is the English key and must not be changed. The right side is
what you correct.

**The rules.**

- **Keep the placeholders.** A part written in braces, such as `{name}` or
  `{time}`, is replaced by a value when the text is shown. The translation
  must contain the same placeholders as the English, spelled the same. You
  may move a placeholder to where it belongs in your language's sentence. Do
  not translate the word inside the braces.
- **Keep the order and the set of entries.** A language file has exactly the
  texts of `en.dart`, in the same order, none missing, none added, none
  empty. This is what lets two people compare a file with the English line
  by line.
- **Digits stay Western.** Numbers are shown with the digits 0 to 9 in every
  language. Do not replace them with the script's own digits.
- **One language on screen at a time.** The system is shown in the language
  the person chose and no other. Do not put the English beside a translation
  in brackets, and do not leave part of a sentence in English.
- **Write the natural length.** Layouts are not sized to the English text, so
  a translation may be longer than the English. Do not shorten a word to
  make it fit. Do not rely on capital letters to carry meaning: most of the
  system's scripts have none.
- **Mind the quotation marks.** A text is a Dart string. If your translation
  contains an apostrophe, write the string in double quotes.
- If the English itself is wrong or unclear, do not edit the key: open an
  issue. The key appears in the app's code and in every language file.

**Check your work.** From the top folder:

```bash
./core/scripts/l10n.py check
```

It needs only Python 3, not a build. It verifies that every language file
has every text of `en.dart`, in the same order, none empty, with the same
placeholders, and prints `ok` or the list of problems. `make test` runs the
same check, and it also runs `dart format`, which wraps long lines in a fixed
way. If you cannot run the formatter, say so in the pull request.

**If you would rather not edit files**, open an issue with the *Translation*
form, which is in the core repository. It asks for the language, the app,
the English text, the current translation and your suggestion.

In either case, say whether you are a native speaker of the language. The
project needs to know which texts a native speaker has read.

### Improve the documentation

The documents are in the repository of what they describe:

| Documents | Repository |
|---|---|
| `README.md` here, this guide, and `docs/` here: the roadmap, how the project is run, and how the repositories fit together | `karna` |
| `core/README.md`, the technical documents in `core/docs/`, and the `README.md` of some services and of the two shared packages | `core` |
| The `README.md` of each app | `apps` |
| `website/README.md` and the site's documentation pages in `website/docs/` | `website` |

They are meant to say what the code does today and to list plainly what it
does not do, in a "Not yet" section. Corrections are welcome wherever a
document is wrong, out of date or hard to follow, including when a command
in it did not work for you.

### Test on a Linux host

The core repository's README says that on a Linux host `make image` builds
directly, without a container, and it lists the prerequisites for macOS
only. Reports from Linux hosts are useful: the distribution and its version,
the processor, what you ran and what happened. Three facts to start from:

- `core/scripts/build-image.sh` needs Linux and a case-sensitive file
  system. The host packages it relies on are the ones installed in
  `core/tools/builder/Dockerfile`.
- Apps are built, and their tests run, in the Flutter container on every
  host (`core/scripts/build-app.sh`), so a container runtime is needed on
  Linux too. The script takes the finished app from `build/linux/arm64`: it
  expects the container to produce ARM64 code.
- `core/scripts/run-qemu.sh` uses emulation (`tcg`) unless it runs on an
  Apple Silicon Mac. `KARNA_ACCEL=kvm` selects KVM.

### Report a bug

Use the *Bug report* form, which is in the core repository. It asks for what
happened, what you expected, the steps, the commit, your host system and
the logs. `make status` prints the commit each repository is at; give all
of them. If you know the problem is in the website, open the issue in the
website repository instead, with the same facts. On the device the system
log is `/var/log/messages` and each app's log is `/var/log/apps/<exec>.log`;
both are kept in memory and are lost on reboot. The boot test writes
`core/out/boot-test.log`.

If the problem lets an app or a person do something the system is meant to
prevent, it is a security report: follow [`SECURITY.md`](SECURITY.md)
instead.

## Setting up, building, running and testing

The Build and run (`core/README.md`) and
Tests (`core/README.md`) sections of the core repository's README are
the reference. In short:

**What you need.** An Apple Silicon Mac or a Linux host; a Docker-compatible
container runtime; QEMU. The scripts also call `cargo` and `python3` on your
own machine: `core/scripts/test.sh` runs the Rust tests there, and
`core/scripts/build.sh` and `core/scripts/install-app.sh` use `cargo` to
make the developer key and to sign app packages. The services' workspace
asks for Rust 1.82 or later. Flutter is not installed on your machine; every
Flutter command runs in the build container. The website needs Node.js and
npm instead, and none of the above; `website/README.md` gives the versions.

**Time and disk.** The first `make image` downloads Buildroot and compiles a
toolchain, LLVM and the kernel: expect one to two hours. Later builds only
rebuild what changed. On macOS the core README gives the build container 6
processors, 8 GB of memory and a 60 GB disk. On the tree this guide was
written against, the image build's working files took about 23 GB, the two
build containers about 4 GB and `core/out/` about 3 GB, so keep 30 GB or
more free. The assistant's language model is a further 470 MB and is optional.

**The commands.** The `make` targets are run at the top; each hands over to
the core repository's Makefile, which finds the apps in the folder beside
it. `make` by itself lists them.

| Command | What it does |
|---|---|
| `make setup` | Fetches `core`, `apps` and `website` at the commits the `karna` repository records. |
| `make status` | Prints each repository's branch and commit, and whether it has uncommitted changes. |
| `./core/scripts/fetch-model.sh` | Fetches the assistant's model. Optional: without it the assistant still carries out its commands but cannot answer questions. |
| `make all` | Builds every app, then the image that ships them. |
| `make apps` / `make image` | Builds only the apps, or only the image. The image packs whatever app builds are in `core/out/apps`. |
| `make run` | Boots the image in QEMU: the screen in a window, a root shell in the terminal. |
| `make test` | Every test that does not need a running device. |
| `./core/scripts/test.sh rust` / `./core/scripts/test.sh dart` | One half of `make test`. |
| `make boot-test` | Boots the built image on a blank data disk and checks the running system. Needs the image and the apps built, and no other device running. |
| `./core/scripts/install-app.sh <name>` | Builds, signs and installs one app on the running device, without rebuilding the image. |
| `./core/scripts/build-app.sh --run <command>` | Runs a command in the Flutter container. `core/docs/apps.md` shows how one app's tests are run this way. |
| `make website` / `make website-dev` | Builds the website into `website/dist`, or serves it on your machine while you edit it. |
| `./scripts/foreach.sh <command>` | Runs a command in every repository, for example `./scripts/foreach.sh git status --short`. |

`core/docs/apps.md` describes how to write, translate,
test and build an app, and `website/README.md` how to build, check and
change the website.

## How the repositories are organised

`docs/REPOSITORIES.md` describes the repositories and
how they depend on one another, and the Layout (`core/README.md`)
table of the core repository's README lists every path inside it. The shape
is:

| Path | Repository | What it is |
|---|---|---|
| `core/services/karna-<name>/` | `core` | One system service each, as one crate of a single Cargo workspace. |
| `core/services/vendor/` | `core` | The third-party Rust crates, kept in the repository. |
| `core/packages/karna_sdk/` | `core` | The Dart client for the bus: what an app uses to reach the system. |
| `core/packages/karna_ui/` | `core` | The shared theme, widgets, keyboard and translation lookup. |
| `core/br2-external/` | `core` | The Buildroot external tree: packages, image configuration, the files laid over the root file system. |
| `core/scripts/`, `core/tools/` | `core` | Build, run and test scripts, and the two build containers. |
| `core/docs/` | `core` | The design documents. |
| `apps/karna_<name>/` | `apps` | One app each, as one Flutter project. |
| `website/` | `website` | The site: its pages in `src/`, its documentation pages in `docs/`. |
| `docs/` | `karna` | The roadmap, how the project is run, and how the repositories fit together. |
| `Makefile`, `scripts/` | `karna` | The targets that drive everything from the top, and two scripts for working across the repositories. |

There is one directory per service and per app on purpose. The roadmap
divides the work into workstreams, each with one owner at a time and
directories of its own, in the repositories the roadmap names for it, so
that work can proceed in parallel without two people editing the same
files. A change that stays inside one directory is easy to review and
unlikely to collide with someone else's.

The shared pieces are the exception: `core/packages/karna_ui`,
`core/packages/karna_sdk` and the bus protocol in `core/docs/bus.md` are
used by everything. A change there needs every app built and tested again,
often changes the apps repository as well, and is worth discussing first.

## Conventions

Each rule is given with its reason. The checks named here are run by
`make test`. The existing code follows these rules with a few exceptions,
such as the home screen, which keeps the sky's colours and some text sizes
of its own. An exception is not a precedent: explain a new one in the pull
request.

### System services

- **System services are written in Rust**, as crates of the workspace in
  `core/services/`. The image build compiles that workspace with the Rust
  toolchain Buildroot provides, so the code must build with the version in
  `core/services/Cargo.toml`.
- **No new third-party crate without discussion first.** The image builds
  offline: `core/services/.cargo/config.toml` replaces the crate registry
  with `core/services/vendor/`, so every crate, and every crate it depends
  on, has to be added to the repository and reviewed. Today the services depend
  directly on two outside crates, `serde_json` and `ed25519-compact`, and
  `karna-init` on none. Open an issue before adding one.
- **`./core/scripts/test.sh rust` must pass and print no warnings.** It runs the
  tests, then builds every target and fails if the compiler prints a single
  warning, then checks the service definitions shipped in the image. A
  warning that is allowed to stay hides the next one.
- **Check every argument before acting on it**, and say in the service's
  document what is refused and with which error code. `core/docs/bus.md`
  is written this way, and callers rely on it.

### Apps

- **Apps are Flutter applications in Dart, built on `karna_ui` and
  `karna_sdk`.** Wrap the app in `KarnaApp` and build screens with
  `KarnaScaffold` and the shared pieces (`KarnaCard`, `KarnaSection`,
  `KarnaTile`, `KarnaButton`, `showKarnaSheet`, `KarnaEmptyState`). That is
  what gives every app the same status line, header, ground with Back and
  Home, keyboard, fonts and theme.
- **Take every colour, size and radius from the shared tokens, and write no
  colour value in an app.** Use `KarnaColors.of(context)`, `KarnaRadius`,
  `KarnaSpacing`, `KarnaSizes` and `KarnaText`. The theme changes between
  day and night and each app has its own tone; a value written into an app
  is right in at most one of them. The one exception among the apps is the
  home screen's sky, whose colours are kept together in
  `apps/karna_home/lib/home_colors.dart`.
- **Every text a person reads goes through `tr`, with the English text as
  the key**, written as one string literal in the call:
  `tr(context, 'Delete this note?')`. The text is listed in the app's
  `lib/l10n/en.dart` and must exist in every language file;
  `./core/scripts/l10n.py check` fails otherwise. A text with no translation is
  shown in English, which would put two languages on one screen. Dates and
  times come from `karna_ui` (`formatLongDate`, `clockTime` and the others),
  which translates them once for the whole system. When you add a text, add
  an entry for it to every language file, as a draft where you do not know
  the language, and say in the pull request which entries nobody has
  checked.
- **Layouts follow the reading direction.** Wherever the two sides of a
  layout differ, use `EdgeInsetsDirectional`, `AlignmentDirectional` and
  `TextAlign.start`, not left and right. Urdu, Kashmiri and Sindhi run from
  the right.
- **No blur, no shadows from the toolkit, no gradient shaders, and nothing
  that moves while the device is idle.** The reference device draws on the
  CPU, where blur is slow and gradient shaders show rings. Soft things (a
  card's shadow, a glow) are small bitmaps computed once and stretched; use
  the ones in `karna_ui`. See
  `core/docs/design.md`.
- **Lay out for the reference screen**: 540x960, portrait, at a device pixel
  ratio of 1, used by touch. Set that size in widget tests.
- **An app reaches the system only through the bus**, with `karna_sdk`, and
  lists the permissions it needs in its `manifest.json`. The bus is the one
  place where "may this app do that?" is decided, and a confined app can
  reach nothing else. An installed app holds no permission until the person
  approves it, so ask for no more than the app needs, and prefer the file
  chooser (`pick`) to the broad files permissions.
- **Dart code is formatted with `dart format` and passes `flutter analyze`.**
  `make test` fails on either.
- `core/docs/apps.md` has the remaining rules for app
  code, such as no plugins that contain native code and where an app keeps
  its data.

### The website

- **The website never claims what is not built.** Every capability on it
  carries its true status, and its statements are checked against the
  roadmap. `website/README.md` has this rule, the checks to run before
  proposing a change, and the rest of the website's conventions under
  "Contributing to the website".

### Everywhere

- **Comments say what the code does, in plain English.** They do not tell
  the history of a change; that belongs in the commit message. A reader
  should be able to understand a file from its comments without knowing how
  it came to be.
- **Tests accompany a change.** A service has unit tests beside its code and
  tests in its `tests/` directory; an app has `test/`; behaviour that only
  shows on a running device is checked in `core/scripts/boot-test.sh`. A
  fix comes with a test that fails without it.
- **Documents stay true.** When a change alters what a document describes
  (a bus method, a permission, a limit, what an app can see), change the
  document in the same pull request, including its "Not yet" section. When
  the document is in another repository (the roadmap here, a page of the
  website), it is a change that spans repositories.
- **Security-sensitive changes need a second reviewer.** These are changes
  to the bus and its permission checks (`core/services/karna-bus`), to the
  app manager's confinement (`core/services/karna-apps/src/confine/` and
  `launch.rs`), to the screen lock (`core/services/karna-system`), and to
  package verification (`core/services/karna-pkg` and
  `core/services/karna-apps/src/install.rs`). Every app's isolation rests
  on these few files, and nobody outside the project has reviewed them yet.
  Say in the pull request that it touches one of them.

## Workflow

1. **Find or open an issue.** Look for an existing one first, in the
   repository the change
   [belongs in](#which-repository-a-change-belongs-in). For a bug, a feature
   or a translation, use the matching form; the forms are in the core
   repository.
2. **Discuss before a large change.** A new service, a change to the bus
   protocol, a new permission, a new dependency or a change to the shared
   packages should be agreed in the issue before code is written. A small
   fix needs no discussion.
3. **Fork that repository and make a branch** for the change. To build and
   test it with the others, work in the matching folder of a clone of
   `karna`: `core/`, `apps/` and `website/` are each a full clone of their
   repository, with branches and remotes of their own.
4. **Build and test.** Run `make test` at the top. Run `make boot-test` as
   well when the change touches a service, the image or the home screen.
   For the website, run the checks `website/README.md` lists. Continuous
   integration that runs the tests on a pull request is planned and not in
   place yet, so these runs are yours to make.
5. **Open a pull request** in the repository the change belongs in. Say what
   it changes and why, and how you tested it; the core repository's
   template asks for exactly this. Add screenshots for a change to the
   interface (`./core/scripts/screenshot.sh` saves the device's screen).
6. **Review.** A maintainer reads the change and may ask for changes. The
   maintainers have not published how long a review takes.
7. **Merge.** A maintainer merges it once it is approved.
8. **The `karna` repository is moved to the merged commit**, by a pull
   request there that changes the submodule's commit. From then on a fresh
   clone of `karna` has the change.

### A change that spans repositories

Some changes need files in more than one repository: a new bus method in
`core` and the app in `apps` that calls it, or a feature and the roadmap row
or website page that describes it. The order is:

1. **A pull request in each repository** the change touches. Name the others
   in each one, so that a reviewer can read them together, and say which
   must be merged first: when an app needs something new in the SDK or a
   service, that is the core pull request.
2. **Test them together before asking for review.** In your clone of
   `karna`, put each folder on your branch of that repository and run
   `make test` at the top, and `make boot-test` when a service, the image or
   the home screen is touched.
3. **Then one pull request in `karna`**, after the others are merged, that
   moves the submodules to the merged commits in a single commit. This is
   what records that those versions work together; until it is merged, a
   fresh clone of `karna` still gets the versions from before the change.
   If the change also touches files of `karna` itself, such as the roadmap,
   they go in this pull request.

`docs/REPOSITORIES.md` shows the commands that move a
submodule's commit.

**Commits.** One logical change per commit. The subject is in the imperative
mood and says what the commit does, for example "Let an app be handed one
file the person chooses". The body explains what changed and why, in
sentences, for someone who reads the history later without the issue open.

## What will not be accepted

- **Anything that makes the system depend on a cloud service to function.**
  The system must work with no network at all. The assistant runs on the
  device for this reason.
- **Telemetry that is on by default.** Nothing about the person or their use
  of the device is to be sent anywhere unless they turned it on.
- **Code whose licence is incompatible with the project's.** The project is
  under the Apache License, Version 2.0. Say where any code you did not
  write yourself comes from and under what terms; see
  [Licensing of contributions](#licensing-of-contributions).
- **Android or AOSP components.** The project's own user space is the point
  of the project.

## Licensing of contributions

- KARNA OS is licensed under the Apache License, Version 2.0. The text is in
  the `LICENSE` file at the root of every repository of the project.
- **What you contribute is accepted under the same licence.** Section 5 of
  the licence says so: a contribution you submit for inclusion is under the
  Apache License, Version 2.0, unless you state otherwise in writing. There
  is no separate contributor agreement to sign.
- Contribute only what you have the right to contribute: work you wrote
  yourself, or work whose licence allows it to be included in an Apache 2.0
  project. If your employer has rights to what you write, make sure they
  agree.
- **Material written by others** must come under a licence that is
  compatible with the Apache License, Version 2.0. Keep its copyright and
  licence notices, say in the pull request where it comes from, and add it to
  `THIRD-PARTY.md` in the repository it goes into. Code under the GPL or
  another copyleft licence cannot be copied into the project's own source.
  The Linux kernel and other such software are built into the image as
  separate programs under their own licences, which is a different thing.
- The licence does not grant the use of the project's name. See
  `docs/GOVERNANCE.md`.

## Where to ask questions

Once the repositories are public: GitHub Discussions for questions and
ideas, and GitHub Issues for bugs, features and translations. No other
channels exist yet. There is no chat, no mailing list and no forum.

How the project is run is described in
`docs/GOVERNANCE.md`.
