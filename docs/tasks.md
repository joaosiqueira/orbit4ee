# Tasks

Exports and other long jobs show up in the Tasks panel. Orbit adds filters, counts, bulk actions and notices, restyles the task configuration dialog, and gives the separate Task Manager page the same look.

- [Tasks panel](#tasks-panel)
- [Task details](#task-details)
- [Loading more tasks](#loading-more-tasks)
- [Cancelling the filtered tasks](#cancelling-the-filtered-tasks)
- [New task notices](#new-task-notices)
- [Task configuration dialog](#task-configuration-dialog)
- [Task Manager page](#task-manager-page)

## Tasks panel

**What it does.** A toolbar at the top of the panel holds:

- a **filter** field (task names);
- **All / Running / Completed / Failed**, each with its count. Running includes submitted and ready tasks. In a narrow panel the counts are dropped, and narrower still each button shows only its icon (the name and count are in its tooltip);
- **Task Manager** and **Cloud Console** as icon links.

Each task is a 36px row: a state icon (to start, running, done, failed), the name, the kind ("Image export" and so on), the running time, and a chevron on hover.

**Unsubmitted tasks** (created by `Export.*` in your script) have a ▶ button that opens their configuration dialog. The section's own **Clear** and **Run all** buttons are compact text buttons.

The "Submitted tasks" heading stays at the top while you scroll and shows a summary, for example "600 loaded · 6 running".

## Task details

Click a task to open its card:

- the error first, if the task failed;
- **Status** (phase and attempt), **Runtime** and start time, **Compute**, **Priority** and **Task ID**;
- GEE's links, and **Copy task ID**;
- GEE's **Cancel**, as a red button on the right, for tasks that can still be cancelled.

## Loading more tasks

GEE lists the most recent tasks first. **Load more** (next to the summary) offers 100, 500 or 1,000 more. Orbit asks GEE for them step by step, with a progress line ("Loading 400 / 1,100") and **Stop**. Once everything is loaded, the summary reads "All N tasks loaded".

## Cancelling the filtered tasks

When a filter is active (a state other than All, or some text) and the visible tasks include ones that are running, submitted or queued, a red **Cancel N** button appears.

1. Click **Cancel N**. A confirmation lists the first five tasks with their kind and the filter in use. **Keep running** is focused, so Enter is safe.
2. Click **Cancel N tasks** to go ahead.
3. Orbit cancels the tasks one after another, showing "Cancelling 4 / 12" and a **Stop** button. Each cancelled row is marked straight away.

When it finishes, the summary reads, for example, "12 cancelled · 2 failed" for a few seconds.

## New task notices

When a run creates new unsubmitted tasks:

- the Tasks icon in the rail shows how many are waiting, and its badge pops;
- unless the Tasks panel is open, a notice appears at the bottom left with the new task's name (or the number of new tasks) and:
  - **Run** (one task), **Run all** (every waiting task is new), or **Run N new** (older tasks are waiting too, and they are left alone);
  - **Open Tasks**.

Run opens each new task's configuration dialog in turn: submit one, and the next opens. If you close a dialog without submitting, the sequence stops. The notice disappears after 6 seconds, but stays while your pointer is over it. Tasks already there when the page loads are not announced.

## Task configuration dialog

![The task configuration dialog with a destination as a segmented control](images/task-config.png)

*Configuring an export: labelled fields, destination tabs, and Run.*

GEE's dialog for configuring an export (image, table, video, …) keeps every field and behaviour, with a clearer layout:

- a header with the task's kind and an ×;
- labels above 36px fields, with units (m, px) inside the field;
- the destination (Google Drive, Cloud Storage, Earth Engine asset, and the others GEE offers) as a segmented control;
- the asset ID as a single field, its root as a segment;
- the task's JSON preview as a collapsible section;
- **Run** as the main button.

## Task Manager page

On `code.earthengine.google.com/tasks`, Orbit applies the same look without the editor:

- the activity rail, with **Code Editor**, **Tasks** (with a dot while tasks run) and **Cloud Console**, plus the Orbit button and your account. The account menu reads your project and offers **Change project** and **Switch account**;
- a heading ("Tasks · Last 10 days · ‹project›");
- the panel's toolbar, with a **Cancelled** filter as well, the summary and **Cancel N**;
- the same rows and detail cards, under a sticky NAME / KIND / RUNTIME header.

### Project picker

GEE's "Choose a Cloud Project" dialog gets the same header and fields as Orbit's other dialogs, with the project list as a floating menu (name and project ID) and **Select** as the main button.
