# cyber-asana

## 0.31.2

### Patch Changes

- ca81e9d: Regenerate the skill forwarders with universal-plugin 0.28.0. Their `npx` fallback now passes `--prefix`, so the CLI is found when run from the root of a pnpm workspace that depends on the package only in a nested project.

## 0.31.1

### Patch Changes

- 5f0c711: Ship `bin/cyber-asana` so the plugin puts the CLI on PATH in Claude Code, which unpacks an npm-sourced plugin without running npm's install and so never creates the `package.json` `bin` link.

## 0.31.0

### Minor Changes

- 92f0e8a: `custom-field create` / `asana_custom_field_create` and `custom-field update` / `asana_custom_field_update` now take `format`, `currency_code`, `custom_label` and `custom_label_position` (create only; update already had them), plus `has_notifications_enabled`, `id_prefix` and `input_restrictions` on both; `custom-field enum-option add` / `asana_custom_field_enum_option_create` take `enabled`. Formats, label positions and input restriction kinds are checked against Asana's lists before any request is sent.
- 0485059: `custom-field attach` and `custom-field attach-portfolio` take `--insert-before` or `--insert-after` with a custom field setting GID to place the field among the container's fields, instead of always last. MCP `asana_custom_field_attach` and `asana_custom_field_attach_portfolio` take `insert_before` and `insert_after`. Giving both fails before any request.
- 6cdfbb2: Cover the remaining goal and time period API parameters. `goal create` and `goal update` take a time period, owner, team, workspace-level flag and like (create also takes followers; update takes a status and custom fields), `goal metric set` takes a custom weight flag, `goal list` filters by portfolio, project, task, team, workspace level and time periods, and `goal time-period list` filters by start and end date. The MCP tools take the same fields. A goal's workspace stays fixed at creation, so `goal update` has no workspace option.
- 84f293e: `portfolio create` / `asana_portfolio_create` and `portfolio update` / `asana_portfolio_update` now take the rest of Asana's portfolio parameters: `archived`, `color`, `custom_type`, `resource_subtype`, `default_access_level`, `public`, `due_on` and `start_on`, and on update `custom_fields` and `html_custom_fields`. Colors, subtypes and access levels are checked against Asana's lists, and dates must be `YYYY-MM-DD`, with `start_on` needing `due_on` and not falling after it, all before any request is sent.
- 69095cc: Cover the remaining project, membership, and user API parameters. `project create` and `project update` (and their MCP tools) take `custom_fields`, `html_custom_fields`, `custom_type`, `resource_subtype`, `icon`, `minimum_access_level_for_customization`, and `minimum_access_level_for_sharing`, and `project create` also takes `followers` (Asana accepts them on create only). `project duplicate` takes `schedule_dates` through `--schedule-start-on` or `--schedule-due-on` and `--skip-weekends`, checked before any request. `project search` takes `limit`, `task project list` takes `include_inherited_projects`, `user list` takes `team`, and `user get` and `user me` take an explicit `workspace`. `createMembership` `role` stays unsent because Asana deprecated it for `access_level`, and `getProjectTemplates` `team` stays unsent because a team already routes to the team templates list.
- d6b0611: Cover the remaining story and record API parameters. `story create` and `comment create` take `--reply-to <comment-gid>` (MCP `parent_comment_gid`) to reply in a thread; `story list`, `comment list` and `story list-goal` take `--created-after`, `--comments-only` and `--newest-first` (MCP `created_after`, `comments_only`, `sort_ascending`); `record create` takes `--default-access-level`; `record stories create` takes `--pin` and `--sticker`; and `record search` takes `--created-on`, `--created-on-after`, `--created-on-before`, `--followers-not` and `--tables-all`.
- 1a11793: Cover the remaining task API parameters. `task create`, `task update`, and `task subtask create` (and their MCP tools) take `approval_status`, `assignee_section`, `custom_type_status_option`, `html_custom_fields`, `liked`, and `external` (OAuth only), and subtask create also takes `custom_type`, projects, and tags. `task list` can list by section, by assignee with a workspace, and by `modified_since`, with a local check on the filter combination. `task dependency list` and `task dependent list` page with `limit` and `offset`, and `task search` takes `limit`. `assigned_by`, `completed_by`, and `assignee_status` stay unsent: Asana marks the first two read-only and deprecates the third.
- 396a58e: `time-entry create` and `update` take `--assignee` and `--attributable-to`, `time-entry list` filters by `--assignee` and `--attributable-to` (`--user` stays as an alias, and both now send Asana's `assignee` rather than its deprecated `user`), and `allocation update` can move an allocation to another person or project with `--assignee` and `--parent`. The MCP tools take `assignee_gid`, `attributable_to_gid` and `parent_gid`. Time entries also take `--billable-status`, `--category` (at most one) and `--description`, and `time-entry list` takes `--timesheet-approval-status` (MCP: `billable_status`, `category_gids`, `description`, `timesheet_approval_status_gid`); these four need Asana's Timesheets and Budgets add-on and answer 402 without it.
- 5e4fa5f: The write commands and tools now accept `--opt-fields` / `opt_fields`, so a caller can choose which fields come back from a create or update (tasks, subtasks, projects, goals, custom fields, tables, records, stories, and more). Commands that discard the API response (follower add/remove, `custom-field attach`) or that poll a job and return another resource (`project duplicate`, `project-template instantiate`, `task-template instantiate`) do not take it. `custom-field enum-option move` prints its own acknowledgement and does not take it either.

## 0.30.0

### Minor Changes

- cead0a0: Skills run the CLI through a forwarder in each skill folder, `node <this skill's folder>/scripts/cyber-asana.mjs`, written by universal-plugin 0.23.0. It runs the plugin's own version on every install route (Claude Code, Cursor, Codex, Copilot CLI) and the local build in a checkout. The `bin/cyber-asana` launcher is removed: only Claude Code put it on `PATH`. The `link-pr` route runs repobuddy through a forwarder pinned to `repobuddy@2.2.0`.
- 64fed1e: `task update --parent` takes `--insert-before` or `--insert-after` to place the task among the new parent's subtasks, instead of always first. `task reorder <gid>` (MCP `asana_task_reorder`) moves a subtask before or after a sibling under the parent it already has.

## 0.29.0

### Minor Changes

- b53ad57: Support Asana Tables and Records: `table` and `record` CLI commands and `asana_table_*` and `asana_record_*` MCP tools, a `tables` and `records` API on the runtime context and the package exports, and table and record parents in `membership` commands. Tables need an Advanced, Enterprise, or Enterprise+ plan, and record search needs a paid plan.

## 0.28.0

### Minor Changes

- 2c2acaf: Ship a plugin-local `cyber-asana` launcher in `bin/`, which Claude Code puts on PATH while the plugin is enabled. It runs the `dist/cli.js` that ships with the plugin, so the CLI always matches the plugin's version and a permission rule written for `cyber-asana ...` matches. The skills call the launcher and no longer fall back to `npx cyber-asana@<version>`. Also documents that `--custom-type` on an existing default task needs `--resource-subtype custom`.

## 0.27.0

### Minor Changes

- ad5ec75: Add `--custom-type <gid>` to `task create` and `task update`, and `custom_type` to `asana_task_create` and `asana_task_update`, so a task can be given a custom type such as Epic. The GID goes in the `data` body of the existing create and update calls. Asana's docs do not say `custom_type` is writable, and it is unverified against a live workspace.

## 0.26.0

### Minor Changes

- f9eb9d3: Add `custom-field delete <gid>` and the `asana_custom_field_delete` MCP tool. Deleting a field that is already gone succeeds and reports `already_absent`.
- e9d77a1: Add `custom-field update <gid>` and the `asana_custom_field_update` MCP tool to edit a custom field's name, description, number precision and format, currency code, label, or enabled state. A field's type cannot be changed.
- 4928798: Add `goal follower add|remove <goal-gid> <user-gid...>` and the `asana_goal_follower_add` / `asana_goal_follower_remove` MCP tools (paid plan).
- 045a0a8: Add `goal metric set` and `goal metric set-current` and the `asana_goal_metric_set` / `asana_goal_metric_set_current_value` MCP tools (paid plan).
- 11b3aae: Add `story list-goal` and `story create-goal` and the `asana_story_goal_list` / `asana_story_goal_create` MCP tools to read and post goal comments (paid plan).
- 3aa2689: Add `goal supporting add|remove` and the `asana_goal_supporting_add` / `asana_goal_supporting_remove` MCP tools to link goals, projects, and portfolios that support a goal (paid plan).
- cb0e093: Add `goal time-period list|get` and the `asana_time_period_list` / `asana_time_period_get` MCP tools, so a goal's time period GID can be found before creating a goal (paid plan; request shapes unverified against a live workspace).
- 5a8d137: Add `notification list|mark-read|mark-unread` and the `asana_notification_*` MCP tools for the Asana inbox. These wrap Asana's beta endpoints, which may change; the help says so.
- b0b732e: Add `custom-field attach-portfolio|detach-portfolio <portfolio-gid> <field-gid>` and the `asana_custom_field_attach_portfolio` / `asana_custom_field_detach_portfolio` MCP tools (paid plan). Both are idempotent.
- 75d9aef: Add `project-brief get | create | update | delete` and the `asana_project_brief_*` MCP tools. Rich text is checked against the `project-brief` HTML rules before it is sent.
- a1c72c8: Add `project follower add|remove <project-gid> <user-gid...>` and the `asana_project_follower_add` / `asana_project_follower_remove` MCP tools. Project members stay under `membership create` / `delete`.
- c666dcd: Add `task duplicate <task-gid> --name <name>` and the `asana_task_duplicate` MCP tool. Asana builds the copy asynchronously, so both return a job; read it with `job get` / `asana_job_get`.
- 0c3ce6d: Add `task project list <task-gid>` and the `asana_task_project_list` MCP tool, which list the projects a task belongs to (paginated).
- 094383b: Add `team for-user <user-gid> --workspace-gid <gid>` and the `asana_team_list_for_user` MCP tool to list the teams a user belongs to.
- fc864e8: Add `time-entry list|for-task|get|create|update|delete` and the `asana_time_entry_*` MCP tools to log and review time on tasks (paid plan). Categories, timesheets, rates, and budgets are not wrapped.

### Patch Changes

- e992033: Fix a polynomial regular expression in the HTML check that could run slowly on long input starting with a tag name.

## 0.25.0

### Minor Changes

- bdaa5ef: Add `cyber-asana html check | fix | rules` and the `asana_html_check`, `asana_html_fix` and `asana_html_rules` MCP tools. They read one rule table of the rich text Asana accepts per surface (`task-notes`, `status-update`), with the live probe behind each rule and the tags not yet verified on a surface. `fix` normalizes a body for a surface, for example writing a status-update heading as a `<strong>` line, because Asana escapes the whole body of a status update that holds `<h1>`-`<h3>`. No API call.
- 9a3ad26: `html check`, `html fix` and `html rules` now cover comments (`--surface comment`) and project briefs (`--surface project-brief`), and the status-update rules are fully probed. A live probe on 2026-11-15 found that a status update also escapes `<table>`, `<tr>`, `<td>` and `<hr>`, which task notes keep; `html check` now flags them there. No tag is left `unverified`.
- 08e643a: Remove the `asana-standup` and `asana-sprint-report` skills, which were stubs that routed to `asana-scrum` since 0.24.0. Use `asana-scrum` (or `/cyber-asana:standup`) for standups and sprint reports.

### Patch Changes

- 5f8c787: Listing a reference interface's implementations works with cyber-agentkit 2.6, which returns a family result for a `<prefix>.*` name. The implementations of each matched interface are listed together.

## 0.24.0

### Minor Changes

- 6144e12: Add the `allocation` command (`list`, `get`, `create`, `update`, `delete`) and the `asana_allocation_*` MCP tools, wrapping Asana's resource-management `AllocationsApi`. `list` filters by `--parent` (a project), `--assignee`, and `--workspace`, and pages like every other list. A workspace whose plan has no resource management answers 402, which exits `7` as other plan limits do. Allocations are the only source of team capacity for the scrum workload report.
- 11f182e: Add `custom-field create`, `custom-field enum-option add | move | update`, and `custom-field attach | detach` to the CLI, with matching `asana_custom_field_create`, `asana_custom_field_enum_option_create`, `asana_custom_field_enum_option_insert`, `asana_custom_field_enum_option_update`, `asana_custom_field_attach`, and `asana_custom_field_detach` MCP tools. `attach` and `detach` are idempotent: they report `already_attached` or `already_detached` and write nothing when there is nothing to change.
- 299a7e2: Add `listTimePeriods` to the goals library surface and a `time_period` field on goal creation, which Asana requires. `pnpm test:system:setup` now also finds or creates a `cyber-asana system test` goal and prints `ASANA_SYSTEM_TEST_GOAL_GID`.
- 0087edd: Fill in health check H8 in `cyber-asana report health`: it now reads Asana Allocations and reports one error per person whose sprint load in effort hours exceeds their capacity for the sprint's dates, with `cyber-asana report workload` as its fix. When capacity is unknown (a 402 plan limit, or no allocation overlapping the sprint) H8 stays `skipped` with that reason and is never shown as passed. Allocations are read only when H8 is enabled.
- 62060a4: `init-asana-scrum` now sets up the `custom-field` sprint model and `portfolio` scopes, recommending `custom-field` for any scope wider than one project, and offers to create the Sprint and Status fields and attach them to each project. It still asks before it creates anything.
- 6dfcda4: `init-asana-scrum` now offers the `project` sprint model: it asks for the backlog project and the sprint portfolio (creating the portfolio on approval), optionally a template project, saves them on the scope, and offers `sprint start`. It also allows `state_carrier: sections` with `project` and `custom-field`.
- 48e134e: Add `portfolio item add | remove` and the `asana_portfolio_item_add` and `asana_portfolio_item_remove` MCP tools, which put a project or nested portfolio in a portfolio and take it out. Both are idempotent: a repeat reports `already_added` or `already_removed` and exits `0`.
- 1cfebd0: Add `project duplicate` and the `asana_project_duplicate` MCP tool. Asana builds a copy as a job, so both wait for it (bounded, `--timeout`) and return the new project GID; `--no-wait` returns the job, and a failed job is an error.
- 1a043f3: An ambiguous reference name now stops the command instead of being skipped. When two plugins ship `cyber-asana.task-conventions`, `task create` (CLI and MCP) used to warn and apply no conventions; it now fails with a `reference-ambiguous` error that lists the options, and the CLI exits `8`. Settle it with the `reference` skill of `cyber-agentkit`, or `reference customize <name> --extends <pick>`. Every cyber-asana reference now loads its frontmatter through one loader.
- a4f7775: Add `cyber-asana report workload` and the `asana_report_workload` MCP tool: per person, the story points, task points, and effort hours (both kinds times `hours_per_point`, with the parts shown) of their incomplete assigned tasks against the capacity Asana Allocations give for the sprint's dates, with utilization, over and under flags, and a team total. `--from` and `--to` replace the sprint with a date window. Capacity that cannot be read is named per person (`plan` for a 402, `no-allocation` otherwise) and the load still shows. Out-of-office entries appear as a note beside capacity and are never subtracted. A half-given or backwards window fails with `window-invalid` and exits `2`.
  
  - Add the `cyber-asana.report.workload` reference; its frontmatter sets `over_allocation_pct` and `under_allocation_pct`, so a team can override them.
- a402615: Add `cyber-asana report dashboard --page <path>`. It writes the dashboard as one self-contained HTML file with a burndown, the health findings, a workload bar per person, and a velocity bar per closed sprint, and publishes nothing. The page has no script and fetches nothing, escapes every task name and text, follows light and dark mode, and fits a phone. A report that is missing, failed, or unsupported is named in its section. It prints the path, or with `--json` returns `{ path, bytes, sections }`. It overwrites a page it wrote before and refuses any other existing file with `page-path-refused` (exit `2`).
  
  The `asana-scrum` skill's dashboard route now offers to write the page and tells you where it is.
- 17c7df3: Add `cyber-asana report dashboard`, with the `asana_report_dashboard` MCP tool. It runs the reports the new `cyber-asana.dashboard` reference lists (default `sprint`, `health`, `workload`, and `velocity`), in order, into one text, `--json`, or `--toon` output, and grades a `status_type` from the health findings with `status_rules`. A report that fails is recorded with its `error.code` and the rest still run. A listed report the CLI does not compute, such as one your repo adds under `cyber-asana.report`, is named as unsupported instead of dropped.
  
  - Add `cyber-asana sprint plan` and the `asana_sprint_plan` MCP tool. It computes the planning totals: the mean velocity, the Allocations capacity, the backlog with running totals, the backlog top that fits both, and with `--tasks` the totals of the tasks you picked against each limit. It writes nothing.
  - Add the plan route to the `asana-scrum` skill and the `/cyber-asana:sprint-plan` command. They propose a commitment, let you edit it, and ask before `sprint start`, `sprint add`, and `sprint start --snapshot`.
  - Add the dashboard route to the `asana-scrum` skill.
  - Add the `cyber-asana.dashboard` reference, so a team can override the reports, forms, status rules, and the status update and page templates.
- e94f119: Add `report dashboard --post-status` (with `--dry-run`) and the `asana_report_dashboard_post` MCP tool, which post the dashboard as a status update on the scope's project or portfolio. The title and body come from the `## Status update` template of `cyber-asana.dashboard`, now written with named `{placeholders}`, and are checked against Asana's HTML subset first. Nothing is posted when health did not run (`health-required`).
- 07483da: Add `cyber-asana report health` and the `asana_report_health` MCP tool: one result per enabled check (H1–H11) over the sprint's tasks — no estimate, a parent carrying points, unassigned, overdue, stale in-progress work, a person over the work-in-progress limit, blocked, no sprint section, a closed sprint still holding incomplete tasks, and a task in two sprints. Each finding carries a level (`error` or `warning`), the task, and a fix command. H8 (over capacity) shows as skipped until allocations are wired. With no workflow state tracked, in progress falls back to incomplete and assigned, and the report says so. A sprint with no section is finding H9, and without H9 enabled it fails with `sprint-none`.
  
  - Add the `cyber-asana.report.health` reference; its frontmatter sets `checks`, `stale_days`, `wip_limit`, and `overdue_grace_days`, so a team can override them.
  - The `asana-scrum` skill gains a health route, and `init-asana-scrum` now verifies with `report health`.
- 396ebb6: Add the `init-asana-scrum` skill, which sets up scrum on Asana for a repo or team: it adds a `project` or `projects` scope, shows the `sections` sprint model's requirements, reports which points, sprint, and status fields exist, offers to create the backlog section and start the current sprint, and writes only the non-default keys of the sprint policy into `.agents/references/cyber-asana.scrum.md`. It asks before it creates or writes anything and is safe to re-run. `init-asana` now ends by offering it.
- 5ae8c8c: Ship the `cyber-asana.scrum` reference: the team's scrum policy (sprint model, length, anchor and name format, backlog section, workflow states and where they are read from, blocked signals, carry-over, velocity window, hours per point, working hours and days, standup window) in its frontmatter, and the definitions of ready and done plus the refinement, planning, standup, review, and retro procedures in its body. Override any key or section in `.agents/references/cyber-asana.scrum.md`. Every key is validated, and a bad value fails with an error that names the key.
- a252a2b: Add `cyber-asana report sprint`, `report retro`, and `report velocity`, with the `asana_report_sprint`, `asana_report_retro`, and `asana_report_velocity` MCP tools. The review compares what a sprint committed with what it completed, added, and removed, with completion rates, carry-over candidates, a daily burndown, and the demo list. The retro adds blocked time (best effort, from task history), cycle time, and estimate against actual. Velocity gives the points per closed sprint and the mean. Story and task points stay apart.
  
  - Add `sprint start --snapshot` (and `snapshot` on `asana_sprint_start`), which posts the sprint's commitment as a status update on each project once and does nothing where one exists. The reports read it back; without it they rebuild the commitment from task history and cannot name removed tasks.
  - Add the `cyber-asana.report.sprint`, `.retro`, and `.velocity` references, so a team can override each layout.
  - Add the review and retro routes to the `asana-scrum` skill, with the `/cyber-asana:sprint-review` and `/cyber-asana:retro` commands. The retro files agreed actions as tasks and offers `sprint close`.
  - Turn the `asana-sprint-report` skill into a stub that routes to `asana-scrum`. It will be deleted in the next minor release, so call `asana-scrum`, `/cyber-asana:sprint-review`, or `/cyber-asana:retro` instead.
- 84f83ce: Add scrum scopes: the projects a scrum team works in. `.agents/cyber-asana.json` takes a `scrum.scopes` list under `schema_version: 3` (the loader still reads 1 and 2, and `config` writes 3 once you add a scope), and the global registry takes `scopes` inside a `repos[]` entry. `config scope add | remove | list` and `scrum scope resolve` (with the `asana_scope_add`, `asana_scope_remove`, `asana_scope_list`, and `asana_scope_resolve` MCP tools) cover the `project`, `projects`, and `portfolio` kinds; a portfolio scope follows nested portfolios, and a task in two projects of a scope counts once. A scope may override only `sprint_model`, `sprint_length_days`, and `sprint_anchor_date`. With no scope configured, the repo's default project acts as an implicit scope. A scope that cannot be chosen stops with `scope-unknown` or `scope-missing` (both exit 2, told apart by `error.code`). `config discover-fields` now also finds the `sprint` ("Sprint", "Iteration") and `status` ("Status", "Stage") enum fields. The `config-asana` skill covers scope add, remove, and list and the new field roles.
- c9777dd: Add sprints and the backlog for scrum scopes. `sprint current | list | tasks | add | start | close` and `backlog list` (with the `asana_sprint_current`, `asana_sprint_list`, `asana_sprint_tasks`, `asana_sprint_add`, `asana_sprint_start`, `asana_sprint_close`, and `asana_backlog_list` MCP tools) compute each sprint's name and dates from the `cyber-asana.scrum` policy (`sprint_anchor_date`, `sprint_length_days`, `sprint_name_format`, `working_days`) and work on the scope's projects. The first sprint model, `sections`, makes a sprint a section in each project, needs no premium search, and honors `carry_over` on `sprint close`. `sprint start`, `add`, and `close` are safe to repeat. The package now ships the `cyber-asana.sprint-model.interface` and `cyber-asana.sprint-model.sections` references. A sprint model the CLI does not build in stops with `model-unsupported`; `sprint-none`, `sprint-unknown`, `model-unsupported`, and `policy-incomplete` all exit 2 and are told apart by `error.code`.
- 204847b: Add `cyber-asana report standup` and the `asana_report_standup` MCP tool: a member's standup computed by the CLI, with Done (a true completed filter over `standup_window`), Today (the current sprint), and Blocked (from `blocked_signals`, each with its blocker), and story and task points kept apart. It carries on without sprint filters when there is no current sprint. `--team` exits `2` with `team-unsupported` until the team scope is built.
  
  - Add the `cyber-asana.report.interface` and `cyber-asana.report.standup` references, so a team can override the standup layout.
  - Add the `asana-scrum` skill, which routes scrum work, and the `/cyber-asana:standup` command. The `asana` skill now sends standup and sprint requests to `asana-scrum`.
  - Turn the `asana-standup` skill into a stub that routes to `asana-scrum`. It will be deleted in the next minor release, so call `asana-scrum` or `/cyber-asana:standup` instead.
- 9eba405: Add the `team` scrum scope and the team standup.
  
  - Add `team members <gid>` and `team projects <gid>`, with the `asana_team_members` and `asana_team_projects` MCP tools. Both page like every other list.
  - Add the `team` scope kind: `config scope add <name> --kind team --team <gid>` (and `team_gid` on `asana_scope_add`). `scrum scope resolve` returns the team's unarchived projects and its members as `people`, including members with no task yet. The built-in `sections` sprint model does not support a `team` scope and stops with `model-unsupported`.
  - Add `report standup --team` (and `team: true` on `asana_report_standup`), which groups the standup by person for any scope. It replaces the `team-unsupported` exit, which no longer exists. `--team` cannot be combined with `--me` or `--member`.
  - Let `init-asana-scrum` offer the `team` kind, and extend the `asana-scrum` standup route and the `cyber-asana.report.standup` layout to the grouped form.
- bcde804: Add the `custom-field` sprint model. Set `sprint_model: custom-field` on the policy or a scope and every `sprint` and `backlog` command works through a `Sprint` enum field instead of sections: a sprint is an option of the field, and the backlog is the incomplete tasks whose Sprint field is unset. It supports `project`, `projects`, and `portfolio` scopes, needs a premium workspace to list tasks, and ships as the `cyber-asana.sprint-model.custom-field` reference. New statuses: `sprint-field-missing` and `sprint-field-ambiguous` (exit `2`), and `premium-required` (exit `7`).
- 6dfcda4: Add the `project` sprint model. Set `sprint_model: project` on the policy or a scope and every `sprint` and `backlog` command works with one project per sprint, grouped in a portfolio: tasks are multi-homed from a backlog project, `sprint start` creates (or duplicates a template for) the sprint project, and `sprint close` carries incomplete tasks to the next one. A scope names its objects with `--backlog-project`, `--sprint-portfolio`, and `--sprint-template` on `config scope add`; a scope that lacks the first two stops with `scope-incomplete` (exit `2`). It ships as the `cyber-asana.sprint-model.project` reference, and `state_carrier: sections` is now noted by the standup and health reports instead of treated as an unknown carrier.
- f52f402: Validate `status_type` in `status create` and `asana_status_create` against the parent type, failing with the coded `status-type-invalid` (exit `2`) and the accepted values. Add `--parent-type` and `parent_type` to skip the parent lookup.
- 9320295: Add `--custom-field-filter <gid>.<operator>=<value>`, `--all`, and `--max-pages` to `task search`, and `custom_field_filters`, `fetch_all`, and `max_pages` to `asana_task_search`. Custom field filters match on `value`, `is_set`, `less_than`, `greater_than`, `before`, or `after`. `--all` pages past the 100-result search cap by sorting on `created_at`.
- 689cb60: Add a workload route to the `asana-scrum` skill: it runs `cyber-asana report workload`, names every person whose capacity is unknown and why, and notes out-of-office entries beside capacity without reducing it. `init-asana-scrum` step 7 now probes Allocations with `allocation list --assignee me` and reports whether they are available, not included in the plan, or not set up yet.

### Patch Changes

- 2178b51: Fix `allocation list --assignee me`, `allocation create --assignee me`, and the `asana_allocation_*` tools taking `assignee: "me"`. Asana's allocations endpoints reject the `me` alias with a 404, so the api layer now resolves it to the caller's GID once per call; a real GID passes through untouched.
- f8e4f65: Update the `asana` SDK to 3.4.0, which adds the Tables and Records APIs.
- 9726a10: Fix `report dashboard --post-status` posting an escaped body. Asana escapes a whole status update when it holds a heading (`<h1>`-`<h3>`), so the shipped `cyber-asana.dashboard` template marks its headings with `<strong>`, and a template that still uses a heading is refused with `status-body-invalid` before anything is posted.

## 0.23.0

### Minor Changes

- e5baec2: Add `section tasks <section-gid>` and the MCP tool `asana_section_task_list`: list the tasks in one section, with pagination, a small default field set, and the same completion filters as `task list` (`--completed-since`, `--incomplete`, `--incomplete-or-completed-since`).
- 0735431: `--completed-since` now lists only tasks completed on or after the date. It used to pass Asana's `completed_since` through, which also returns every open task, while its help text claimed otherwise. The filter is applied on the client, so a page can hold fewer tasks than `--limit`. Asana's own behavior stays reachable as `--incomplete-or-completed-since`. `--completed-since now` is now a usage error (exit 2) that points at `--incomplete`, and `--completed-since` with `--incomplete` is a conflict (exit 2).
  
  The MCP tools `asana_task_list` and `asana_task_my_tasks` gain `incomplete_or_completed_since`, and their `completed_since` keeps only completed tasks. In the library, `completedSince` on `listTasks`, `listTasksForSection`, `getMyTasks`, and `listSubtasks` is the true filter; pass `incompleteOrCompletedSince` (for example `"now"`) for Asana's own semantics.

### Patch Changes

- 26026e8: Point skill installation at the Claude Code marketplace instead of `npx skills`.
- b63877e: `asana-standup` and `asana-sprint-report` use the fixed `--completed-since` and the new `section tasks` for a sprint section, instead of filtering a project's tasks by section by hand.

## 0.22.3

### Patch Changes

- 1a3e4c7: `init-asana` again pins `npx cyber-asana@<exact>` to the version it resolves with `npm view`, instead of carrying a literal version that contradicted that step. The skill is now exempt from the release step's pin stamping, which had overwritten the placeholder. It also drops two dated size figures and keeps the reasons.

## 0.22.2

### Patch Changes

- 14cd9f0: Update `cyber-agentkit` to 2.0. Task conventions now resolve references from the repository root (the nearest folder holding `.git`) instead of the working folder's chain of `.agents/references/` folders.
- ce8161f: Drop the retired `merge: merge-sections` from the `config-asana` skill, the task-conventions reference, and the docs. A repo copy of the task-conventions reference needs no `merge` key: cyber-agentkit 2 patches by default.

## 0.22.1

### Patch Changes

- 5729f09: Include `CHANGELOG.md` in the published package.

## 0.22.0

### Minor Changes

- 018f24e: Move from `@cyberuni/agent-harness` to `cyber-agentkit` 1.0.0. The plugin now depends on the `cyber-agentkit` plugin instead of `cyber-agent-harness`, and task conventions resolve through its reference layers.
- 9c9416b: Update runtime dependencies.

## 0.21.1

### Patch Changes

- d1929a4: Declare the `cyber-agent-harness` plugin dependency by name only, so the plugin installs from any marketplace instead of only `cyberplace`.

## 0.21.0

### Minor Changes

- 98c7797: Narrow the library entry to its intended public surface. Each domain now exports its use cases, its standalone functions, and its gateway types; `events`, `memberships`, `rules`, `status`, and `task-templates` join the other domains (`getEvents`, `listMemberships`, `triggerRule`, `listStatuses`, `listTaskTemplates`, and the rest).
  
  Breaking for library consumers: the Asana SDK gateway adapters (`createAsana*Gateway`), the CLI/MCP wiring (`createRuntimeContext`, `registerCliCommands`, `registerMcpTools`), the repo and global config helpers, and `setAmbientToken`/`getTokenOverride` are no longer exported. Use the standalone functions, or pass your own gateway to `create*Api`.
- b6b48aa: Ship `project-tracker.capabilities.asana`, a reference that tells repobuddy's `issue` and `epic` skills how to search, create, link, retype and close work in Asana: an issue is a task, an epic is a parent task with subtasks, and retyping happens in place. Initiative is not covered yet and is marked unsupported. Asana is a private tracker, so nothing from it is copied into a public one.
- ddb5587: Rate-limit every Asana request. A per-token limiter keeps the CLI, the MCP server and the library under Asana's limits, waits instead of failing, and retries a 429 after `Retry-After`. Set `ASANA_PLAN` to `free` (default) or `paid`, or `ASANA_RATE_LIMIT_PER_MINUTE` to set the budget yourself.
- 954bffa: Remove the deprecated `ASANA_TOKEN` and `ASANA_WORKSPACE` environment variables. Only `ASANA_ACCESS_TOKEN` and `ASANA_WORKSPACE_GID` are read; rename the old variables if you still set them. `auth status` no longer lists `ASANA_TOKEN` as a credential source.
  
  The workspace fallback on `--workspace-gid` now goes through the same guard as the token, so an unexpanded `${ASANA_WORKSPACE_GID}` placeholder counts as unset instead of being sent as the GID.
- aa73944: Remove `config migrate-conventions`. A repo config that still has a `conventions` block is still rejected; the error now says to move its keys into the frontmatter of `.agents/references/cyber-asana.task-conventions.md` and delete the block.
- 6b9fbbc: Make the skills self-contained. `init-asana` no longer ships `scripts/cyber-asana.mjs`, which reached out of the skill folder to `dist/cli.js`. It resolves the CLI as `pnpm exec cyber-asana` where `cyber-asana` is a direct dependency, then a global install, then a pinned `npx cyber-asana@<exact>`. Skill README links to sibling skills are now GitHub URLs, and the `repobuddy` call in `link-pr` is pinned to an exact version.
- 50304dd: Type the library's Asana-returning functions and gateway interfaces (`getTask`, `listProjects`, `TaskGateway`, `ProjectGateway`, and more) against the real `Asana.*` shapes instead of `any`. `Task` also gains `custom_fields`, `num_subtasks`, and `start_at`.
  
  Because Asana's `opt_fields` parameter can omit any field except `gid`, every resource's `name` and `resource_type` are now optional on the type, matching what the API actually returns rather than assuming a field is always present. TypeScript consumers accessing `.name` or `.resource_type` without a null check will need to add one.

### Patch Changes

- 3d867ba: Fix three contradictions in the plugin skills: sprint-report no longer says a task can carry both story and task points, sync-asana-project names `ASANA_WORKSPACE_GID` instead of the deprecated alias, and init-asana no longer says the config stores projects only.
- 09adc77: Fix `events get` dropping the sync token and `has_more` after the first call. Asana returns them on the response body, not on the page object the SDK hands back, so every follow-up poll reported no token and an exhausted feed.
- ad8d764: The short GID flags (`--project`, `--task`, `--parent`, `--workspace`, and the rest) are now documented as supported aliases of their `--<resource>-gid` forms instead of "legacy" ones. Help reads `(alias of --project-gid)`. Both spellings stay in 1.x.

## 0.20.0

### Minor Changes

- beeddc9: Update runtime dependencies.
- 8647abd: Treat story points and task points as two field roles. `config discover-fields` now maps "Story Points"/"SP" to `story_points` and "Task Points"/"TP" to `task_points`, so a project with both fields saves both without asking. The task conventions tell agents to classify each task as user-story work or a chore and set only the matching field — never the same value in both, and nothing on a parent task. The sprint report and standup skills total the two separately.
- e3406eb: The `improve-description` skill is now the `/cyber-asana:tidy-description` command. Its procedure moved into the `asana` skill as the **Tidy a description** route (`skills/asana/references/tidy-description.md`), so a request to clean up a task or project description, or to recover when `html_notes` fails with "XML is invalid", reaches it through the `asana` skill. The command takes the same arguments: `[task-gid] [emoji] [template:prd|bug|research] [tone] [sources]`. If you invoked `improve-description` by name, use `/cyber-asana:tidy-description` or ask the `asana` skill instead.

### Patch Changes

- 5e9faae: Ship the readme in the npm package so the npm page renders it. Readme links now point at absolute GitHub URLs.
- da63ed9: Task conventions: story points cover all work needed to deliver a story, including its tests and required refactors. A finished task records its actual effort split across both points fields.
- 892eb18: `task update` accepts `--no-completed` to reopen a completed task, sending `completed: false`. Omitting both `--completed` and `--no-completed` still leaves completion untouched.

## 0.19.0

### Minor Changes

- c84a66d: Update runtime dependencies.

### Patch Changes

- 956a3ab: Resolve the `cyber-asana.task-conventions` reference through `@cyberuni/agent-harness` instead of `buddy-agent-harness`, and point the skills and the Claude Code plugin dependency at the `cyber-agent-harness` plugin, which now ships the `reference` skill.

## 0.18.0

### Minor Changes

- e5c4a0b: Update runtime dependencies.
- 2f766cd: `task get --with-stories [--since <iso-time>]` returns the task and its stories (comments and change history) in one output as a `stories` field, paging through every story. `--since` filters stories by `created_at` on the client and implies `--with-stories`. The MCP tool `asana_task_get` takes the same options as `with_stories` and `since`.

### Patch Changes

- 545bd03: Fix `task dependency add|remove` and `task dependent add|remove` (and the matching MCP tools): send dependency and dependent GIDs as plain strings, which Asana requires, instead of `{ gid }` objects that it rejects with "Not a valid GID type: object".

## 0.17.0

### Minor Changes

- 04b47fe: `task create` and `asana_task_create` now apply `defaults.section` themselves. When a task is created in the repo config's default project and `defaults.section` is set, it is created directly in that section, in the same API call, so there is no separate placement step to forget or to fail on its own. A task created only in other projects is never placed, because the section belongs to the default project. Opt out per call with `--no-default-section` (CLI) or `default_section: false` (MCP).
- b00118b: Update runtime dependencies.
- 509677d: Update runtime dependencies.

## 0.16.0

### Minor Changes

- 455285b: Add the `asana` skill: the single entry point for Asana work. It routes a request to the skill that owns it (`init-asana`, `config-asana`, `asana-standup`, `asana-sprint-report`, `link-pr-to-task`, `improve-description`, `create-tasks-from-code`, `sync-asana-project`), creates tasks, and tracks session work — reusing an incomplete task of yours that describes the same outcome and commenting the branch and pull request on it, or creating one, per the `cyber-asana.task-conventions` reference.
  
  **Renamed:** the `create-asana-task` skill is replaced by the `/cyber-asana:create-task` command. Its procedure is unchanged and now lives in the `asana` skill's `references/create-task.md`, which both the command and the `asana` skill follow. Codex has no plugin commands; there, and in skills-only installs, ask for a task and the `asana` skill files it. If you installed `create-asana-task` on its own with `npx skills add`, install `asana` instead.
- 74ff399: Expose the API surface added in `asana` 3.2.0.
  
  - New `ai-studio` commands and MCP tools for AI Studio usage: `ai-studio runs` / `asana_ai_studio_run_list` lists each AI Studio run with its model and credits used, oldest first (poll forward with `--start-at`), and `ai-studio seats` / `asana_ai_studio_seat_list` lists seat allocations (`--state active|revoked`). Both take `--division-gid`. Asana restricts these endpoints to service accounts in organizations licensed for AI Studio.
  - `task list`, `project list`, and `portfolio list` (and `asana_task_list`, `asana_project_list`, `asana_portfolio_list`) accept a custom type filter (`--custom-type <gid>` / `custom_type`). An empty value selects items with no custom type.
- f200828: **Breaking:** task conventions (`task_name_format`, `description_template`, `default_tags`) now come only from the frontmatter of the `cyber-asana.task-conventions` reference, resolved the buddy-agent-harness way (repo `.agents/references/`, user `~/.agents/references/`, installed plugins, then the copy cyber-asana ships) and merged key by key. The `conventions` block in `.agents/cyber-asana.json` is no longer read: a config that still has one fails to load, and `config set`/`config show` no longer accept or print `conventions.*` keys.
  
  Move an existing block with the new `cyber-asana config migrate-conventions` command. It writes the keys into the frontmatter of `.agents/references/cyber-asana.task-conventions.md` (created with `merge: merge-sections` when absent; an existing file only gains frontmatter keys, and a key it already sets is refused) and then drops the block. It honors `--json`, `--toon`, and `--dry-run`.
- 4514686: Fold the `create-tasks-from-code` skill into the `asana` router as the **Import TODOs** route, and add the `/cyber-asana:import-todos` command. The `create-tasks-from-code` skill is removed: ask the `asana` skill to turn TODO/FIXME comments into tasks, or run `/cyber-asana:import-todos`. The procedure lives in `skills/asana/references/import-todos.md` and now creates each task through `references/create-task.md`, so imported tasks follow the repo's task conventions.
- 3a1edb5: Fold the `link-pr-to-task` skill into the `asana` router as the **Link a PR** route, and add the `/cyber-asana:link-pr` command. The `link-pr-to-task` skill is removed: ask the `asana` skill to link a pull request to its task, or run `/cyber-asana:link-pr`. The procedure lives in `skills/asana/references/link-pr.md` and now works on every major git host — GitHub (including Enterprise), GitLab (including self-hosted), Bitbucket Cloud and Data Center, Azure DevOps, Gitea, and Forgejo/Codeberg — with that host's official CLI or REST API. When the host's CLI is missing or logged out it hands off to repobuddy's `init-buddy` skill if installed, or asks for the pull request URL.
- f4d1092: The plugin no longer starts the MCP server. It ships the CLI and skills only, and the MCP server is opt-in.
  
  **Breaking:** a plugin install (Claude Code, Cursor, Codex, Copilot CLI) no longer registers the `cyber-asana` MCP server, and the package no longer publishes `mcp.json` or `.mcp.json`. The skills drive the CLI instead, which costs far fewer context tokens than 100+ MCP tool schemas. To keep the MCP tools, run the `init-asana` skill and accept its MCP step, or add `npx -y cyber-asana@<version> mcp` to your client's MCP config yourself. The `cyber-asana mcp` command, the `cyber-asana/mcp` export, and every MCP tool are unchanged.
- 68e08f7: The `asana` skill now plans the work before it creates a task. For a task request and for session tracking alike, it splits the request or the session (its conversation, commits, and diff) into units of work, looks each one up among the project's tasks, your incomplete tasks, and recently completed ones, and reuses a match instead of filing it twice. Two or more units that serve one outcome become subtasks of a parent task; a unit that waits on another gets a dependency. It shows the plan first and asks before creating more than one task or changing an existing one, and it marks a task complete only when you say so. The procedure lives in the skill's `references/plan-work.md`; the grouping rules live in a new **Grouping** section of the `cyber-asana.task-conventions` reference.
- 815f9f8: Estimate story points without hard-coding a field GID. A project entry in `.agents/cyber-asana.json` can now record custom fields by role (`fields.story_points: { gid, name }`):
  
  - `cyber-asana config discover-fields [project]` finds the project's story point field by name ("Story Points", "Task Points", "Points", "pts", "SP" on a number or dropdown field) and saves it. When several fields match, it lists them and saves none.
  - `cyber-asana config set-field <role> <field-gid>` and `config unset-field <role>` register or clear one by hand.
  
  The `cyber-asana.task-conventions` reference gains a **Story points** section: when a task's project has such a field, estimate or measure it with 1 point as the effort a senior staff engineer who knows the stack and the domain needs to fix a one-line bug, about one hour.
- b66e257: Ship the `cyber-asana.task-conventions` reference: when to use a task, a subtask, or a dependency; what to fill in for a task and its subtasks, custom fields, and comments; and how to track session work. Its frontmatter holds the task conventions the CLI and MCP apply. Agents load it by name, and a repository or user can override it section by section.

### Patch Changes

- f894d94: Update the bundled `commander` to v15. CLI behavior is unchanged, except that a "too many arguments" usage error now also names the extra arguments (for example `Expected 0 arguments but got 1: extra.`). It still exits with code `2`.
- 915a379: The `asana` skill's work planning now reads the session's pull or merge request on any major git host, through the host table in `skills/asana/references/link-pr.md`, instead of calling `gh` directly.
- 7ede5f2: Update runtime dependencies: `@modelcontextprotocol/sdk` 1.31.0, `asana` 3.2.0, `yaml` 2.9.1, and `zod` 4.6.5.

## 0.15.0

### Minor Changes

- 6ae5a52: Rename and broaden the `pin-asana-projects` skill to `config-asana`. It now covers adding, removing, and refreshing both projects and users, in either the committed repo config or the personal global registry, rather than only seeding projects into the repo config. Anyone installing the old skill by name (`npx skills add cyberuni/cyber-asana --skill pin-asana-projects`) should switch to `config-asana`.
- 1ab48da: Add a global, cross-repo Asana project registry. Pass `--global` to `config show`, `list`, `path`, `resolve-project`, `add`, `remove`, or `sync` to read or write a personal registry outside any repo (default `$XDG_CONFIG_HOME/cyber-asana/config.json`, or `CYBER_ASANA_GLOBAL_CONFIG`), keyed by a normalized git remote URL (override with `--repo <key>`). Pass `--merged` to `show`, `list`, or `resolve-project` to union it with the repo config, with the repo config winning a `gid` conflict. Also exports `resolveRepoKey` and `loadEffectiveProjects` for skill scripts to resolve the same merged view in-process.
- 778e867: Mirror users into the global registry (`--global` on `add-user`, `resolve-user`, `remove-user`, `remove-alias`, and `list-users`), and add `--merged` to `resolve-user` / `list-users` to union them with the repo config. Unlike projects, global users are a flat list — not filed per repo — since a person's identity doesn't change with which repo you're in. `--assignee` on task create/update now falls back to the global registry when the repo config has no match (via the new `resolveEffectiveAssignee`/`resolveEffectiveUser` exports), trying the repo config to completion first so an alias that's unambiguous in each registry never becomes a false cross-scope collision.
- 9ebd625: Give the repo config richer project entries and repo-wide defaults.
  
  Project entries carry `aliases`, a `purpose` line, and a `default: true` marker alongside `gid` and `name`, so a project can be reached by keyword and an agent can tell what belongs in it. Two optional top-level blocks join them: `defaults` (`assignee`, `section`) and `conventions` (`task_name_format`, `description_template`, `default_tags`). The schema moves to version 2; a version 1 file still parses and is upgraded in place on the next write.
  
  Manage them with `config add --alias --purpose --default`, `config set-default`, `config remove-project-alias`, and `config set` / `config unset` for the dotted keys.
  
  `task create` and `asana_task_create` resolve through the registry: a project may be given as a name or alias, and with none given the project marked `default: true` is used, as is `defaults.assignee` when no assignee is given. They also apply the repo's conventions — `description_template` as the description when no notes are given, and `default_tags` when no tags are given. Updates are unaffected, so editing a task cannot silently reassign it.
  
  Both surfaces can now send tags on creation: `--tag <gid-or-name[,...]>` on the CLI, `tag_gids` on `asana_task_create`. A tag may be named rather than given by GID — a numeric value is used as-is, and anything else is resolved against the workspace's tags.
  
  Migration:
  
  - `--project` on `task create` now follows the same contract as `--assignee`: a numeric value is a GID, and anything else is looked up in the repo config. `--project-gid` is sent to Asana untouched, so pass it for a value that is neither numeric nor registered.

## 0.14.0

### Minor Changes

- 92e8e18: Accept a comma-separated list in `config add-user --alias` (`--alias ali,al`), alongside a repeated flag, so several aliases can be set in one value instead of being stored as a single alias containing commas.
- 53694b9: Add `config remove-alias <alias...>` to drop aliases from the repo user registry without removing the user. Aliases can be given as several arguments or a comma-separated list; an unregistered alias fails the command and leaves the config unchanged.

## 0.13.0

### Minor Changes

- 30a03a0: `config add-user --search <query>` finds a user by name or email through Asana's typeahead search and registers them, so you no longer need the GID up front. It registers a single hit, or the one hit whose name or email matches exactly. Otherwise it lists the candidates and writes nothing.
- 199cd25: Add a repo-local user registry to `config`: `config add-user <user-gid> --alias <alias>` fetches and stores a user's name and email, `config resolve-user` turns an alias, email, or name into a GID with no API call, and `config list-users` / `config remove-user` manage the entries. `config sync` now refreshes registered users too.
- 6dcddfe: Every singular `get` command now accepts `--opt-fields`, and every `asana_<resource>_get` MCP tool accepts `opt_fields`. `user me` and `asana_user_me` accept them too. Use them to request fields that Asana leaves out of a single-resource read.
  
  When you leave the option out, each `get` returns the same fields as before. `membership get` does not take the option, because Asana's endpoint has no `opt_fields`.
- d6ef7d8: `--assignee` on `task create`, `task update`, and `task subtask create` — and a new `assignee` parameter on the matching MCP tools — now accepts an alias, email, or name registered with `config add-user`, in addition to a user GID or `me`. It resolves from the repo config with no API call and errors only when the value is unregistered or matches more than one user. `--assignee-gid` still takes a GID as-is.

### Patch Changes

- 4286acd: `user list` and `asana_user_list` no longer fail with `400 The result is too large` on large workspaces. They now page through `GET /users?workspace=` (sorted by user ID), and so accept `--limit`, `--all`, and `--max-pages` (MCP: `limit`, `fetch_all`, `max_pages`) like other list commands.

## 0.12.1

### Patch Changes

- 3db4e08: Bundle the CLI's dependencies into `dist/cli.js`, and let the skills invoke it directly.
  
  An installed agent plugin is a copy of a source checkout, not an npm install, so its directory has
  no reliable `node_modules`. That is why every skill had to shell out through a pinned `npx` — the
  fetch was the only thing supplying the dependency tree. The published `dist/cli.js` now inlines each
  runtime dependency and runs with no `node_modules` present at all.
  
  `skills/init-asana/scripts/cyber-asana.mjs` launches that shipped CLI, and the **Ensure cyber-asana
  CLI** section now prefers it, falling back to a global install and then to pinned `npx` exactly as
  before. The fallback is deliberate: resolving the launcher path is model behaviour, not a guarantee.
  
  The library entries (`.` and `./mcp`) are unchanged. Their dependencies stay external so a consumer
  that also uses zod or the MCP SDK shares one copy instead of getting a private inlined duplicate.

## 0.12.0

### Minor Changes

- 0a839d6: Close the cross-surface gaps in the goals and status domains: `goal create` / `goal update` gain `--start-on` and `--html-notes`, `goal update` gains `--clear-due-on` and `--clear-start-on`, and `status list` gains `--created-since`. The matching MCP parameters land on `asana_goal_create`, `asana_goal_update`, and `asana_status_list`.
  
  Asana has always taken `start_on` and `html_notes` on both goal write endpoints and `created_since` on the status listing, but none of the three had a CLI or MCP surface. A goal's date range could only be half-set, a goal description could only be plain text, and asking what was posted since the last check-in meant paging the whole status history and filtering locally.
  
  Both goal dates are nullable, so unsetting one needs its own input — `--clear-due-on` and `--clear-start-on` send an explicit null, the way `task update` already does. Naming a date together with its clear flag, or `--notes` together with `--html-notes`, is a usage error caught locally before any request is sent.
  
  The custom-fields domain was swept for the same class of gap and is clean: every parameter the Asana SDK accepts on its six implemented operations is already reachable from both surfaces.
- 7f3cfb3: `section create` and `asana_section_create` accept a placement
  
  Asana's create-section endpoint has always taken `insert_before` / `insert_after`, but
  cyber-asana only sent the name — a new column had to be created and then moved. Both
  surfaces now expose the same placement flags `section move` already had:
  
  ```sh
  cyber-asana section create "In Review" --project-gid <gid> --insert-after <section-gid>
  ```
  
  Naming both placements is a usage error, caught before any request is sent.
- cca9677: Close cross-surface gaps in the stories, attachments, and tags domains — fields Asana accepts on
  endpoints this package already wraps, but that reached neither the CLI nor the MCP tool.
  
  - `story create` / `story update` (and the `comment` aliases) gain `--pin`, `--unpin`, and
    `--sticker <name>`; `asana_story_create` / `asana_story_update` gain `is_pinned` and
    `sticker_name`. Pinning or stickering is an edit in its own right, so `update` no longer needs a
    replacement body. `--pin` with `--unpin`, and a sticker outside Asana's twelve, are usage errors
    caught before any request is sent.
  - `tag create` gains `--follower <gid[,gid...]>` and `asana_tag_create` gains `follower_gids`.
    Asana takes `followers` only at creation, so `update` deliberately has no counterpart.
  - `tag update` gains `--clear-color` (`clear_color` over MCP) for Asana's nullable tag colour,
    mirroring `task update --clear-due-on`.
  - `asana_attachment_create` gains `connect_to_app`, and `attachment create` gains
    `--connect-to-app`. Asana honours it only on an external `--url` attachment, so pairing it with a
    file upload is a local usage error.
  - `asana_tag_delete` is now idempotent, like the CLI and every other delete in the package. Its
    response body changes from `{ ok: true, deleted: "<gid>" }` to the shared
    `{ deleted, resource, gid, already_absent }` record.
- 33d11a4: Close cross-surface gaps in the projects and project-templates domains.
  
  - `project list` gains `--archived` / `--no-archived`, and `asana_project_list` gains
    `archived`. The gateway had threaded Asana's `archived` filter all along; neither
    surface exposed it.
  - `project create` / `project update` gain `--archived` (and `--no-archived` on update),
    and `asana_project_create` / `asana_project_update` gain `archived`. Asana has accepted
    `archived` on both endpoints all along; no surface could archive a project.
  - `project create` / `project update` gain `--owner`, `project update` gains
    `--clear-owner`, and the matching MCP tools gain `owner` / `clear_owner`. Asana's
    nullable `owner` had no setter on any surface.
  - `project create` / `project update` gain `--default-access-level`, and the matching
    MCP tools gain `default_access_level`. Its sibling `privacy_setting` was already
    exposed on both surfaces.
  - `project-template instantiate` gains `--privacy-setting` and
    `asana_project_template_instantiate` gains `privacy_setting`. Both surfaces exposed only
    the `public` boolean, which Asana deprecated in favour of `privacy_setting`.
  - `project-template instantiate` gains `--strict-dates` and
    `asana_project_template_instantiate` gains `is_strict`. Asana's `is_strict` turns an
    unfilled date variable into an error rather than a silently defaulted date; neither
    surface could ask for it.
  - `project-template instantiate` gains a repeatable `--requested-role` and
    `asana_project_template_instantiate` gains `requested_roles`. `requested_dates` was
    already plumbed on both surfaces; its role counterpart was not.
- d21d4df: `auth status` accepts `--client-id` and `--client-secret`
  
  The flags already reached `auth login`, `auth token`, and `auth logout`, but the one command that explains which app registration wins could not see them. `cyber-asana auth status --client-id <id>` now reports the registration a given pair would resolve to, and which sources it shadows, before you authorize with it.
- e43fd55: `asana_portfolio_delete` is now idempotent, like every other delete in the package. It was the one
  delete calling Asana bare, so deleting a portfolio that was already gone handed the agent a 404 while
  the same retry on `cyber-asana portfolio delete` reported it as already deleted. The tool now returns
  the shared acknowledgement — `{ deleted, resource, gid, already_absent }` — instead of a fixed
  `Deleted portfolio <gid>` sentence.
- a13401c: `portfolio list` gains an owner filter on both surfaces. The `owner` parameter was already threaded
  through the portfolios gateway and `api.ts` and sent to Asana, but neither caller could set it:
  the CLI now takes `--owner-gid <gid>` (legacy alias `--owner`) and `asana_portfolio_list` now takes
  `owner_gid`. Asana honors the filter for service-account tokens; a regular personal access token
  lists only its own portfolios either way. When no owner is given, no `owner` key is sent.
- fd8f7ba: Close the cross-surface field gaps in the `tasks` domain, so the CLI and MCP expose what Asana's task endpoints have always accepted.
  
  - `task create` gains `--start-on` and `--completed`; `asana_task_create` gains `start_on` and `completed`. Both were settable on update but not create, even though Asana's create body takes them.
  - `task create` and `task update` gain `--due-at` and `--start-at`, and `task update` gains `--clear-due-at` and `--clear-start-at`. `task search` already filtered on the due *time*, so tasks with one were findable but not writable. A date paired with its date-time twin is a usage error caught locally, because Asana documents the two forms as not to be used together.
  - `task update` gains `--clear-assignee` (`clear_assignee` on `asana_task_update`) — `assignee` is nullable, but it was the one nullable field the command wrote with no clear counterpart, so unassigning a task was not expressible.
  - `task subtask create` and `asana_task_subtask_create` now take the same write fields as their `task create` siblings — rich notes, start dates, resource subtype, custom fields, and followers all previously fell off at the gateway. Callers of the programmatic `createSubtask` should note its options change from camelCase (`{ notes, assignee, dueOn }`) to the shared `CreateTaskFields` shape (`{ notes, assignee, due_on, ... }`).

## 0.11.0

### Minor Changes

- 30d1430: Add `--start-on` and `--clear-start-on` to `task update`, and the matching `start_on` / `clear_start_on` parameters to the `asana_task_update` MCP tool.
  
  Asana's task `start_on` field had no CLI or MCP surface on update, so setting a task's date range meant falling back to the raw API. `cyber-asana task update <gid> --start-on 2026-09-01 --due-on 2026-10-31` now sets both, and `--clear-start-on` sends an explicit null the way `--clear-due-on` does. Naming both `--start-on` and `--clear-start-on` is a usage error caught before any request is sent.

### Patch Changes

- ec491c5: Ship a `SETUP.md` at the plugin root so an agent can finish plugin setup — the Asana personal access token and workspace GID its bundled MCP server reads from the environment — without re-deriving the MCP wiring the install already did.
- b6622d2: Catch `npx -y cyber-asana` as an unpinned invocation. The catalog contract's pinning rule skipped over `--yes` but not its `-y` abbreviation, so the shorter spelling passed unchecked in every skill and reference file.
- a5565a6: Hold the plugin root's `SETUP.md` to the skill catalog contract: it must exist, sit on the publish allowlist, pin the `npx cyber-asana` commands it prescribes, and resolve every skill it hands off to — so a renamed or dropped skill breaks the build instead of leaving a dead handoff in the file a fresh install reads first.

## 0.10.0

### Minor Changes

- 38054a4: Add the `improve-description` skill for cleaning up and rewriting task and
  project descriptions.
  
  The default pass is a copy-edit, not a rewrite: collapse runs of blank lines, fix
  typos and broken markup, turn dash lists into real lists — while preserving the
  author's message, wording, and section structure. Emoji, templates, tone changes,
  and research-backed citations are opt-in modifiers the user asks for, never
  applied by default.
  
  The skill also documents Asana's rich-text HTML subset, verified against the live
  API, because the rejection is a bare `XML is invalid` that names neither the tag
  nor the position. Notable corrections to what the tags are commonly assumed to
  be: `<h1>`–`<h3>` and `<pre>` are supported; `<h4>`–`<h6>`, `<p>`, `<br>`, and
  `<div>` are not. Paragraphs are separated by literal newlines. A bare `<body>`
  wrapper is mandatory and may carry no attributes. A raw `<` or `>` is rejected
  even inside `<code>` and `<pre>`, and `<code>` nested inside `<pre>` fails with
  an opaque "unexpected error occurred".

### Patch Changes

- 8dd0938: Fix `task get-many --opt-fields` failing with HTTP 400 `Parameters are not
  accepted in a batch action path`.
  
  Each batch action built its `relative_path` as `/tasks/<gid>?opt_fields=<fields>`,
  and Asana's Batch API rejects a query string there. The requested fields now ride
  in the action's own `options.fields` array — where the Batch API schema puts
  output options — and the path stays bare. Without `--opt-fields` no query string
  was ever appended, which is why only the flag path failed.

## 0.9.0

### Minor Changes

- 1178597: Distribute the agent plugin inside the npm package.

  The published package root is now the plugin root: the tarball carries
  `plugin.json`, `mcp.json`, `skills/`, and the Claude Code, Cursor, and Codex
  manifests alongside `dist/`. Claude Code can install it from a marketplace with
  an `npm` source — `/plugin marketplace add cyberuni/cyber-asana` then
  `/plugin install cyber-asana@cyberuni` — instead of cloning the repo.

  The portable `plugin.json` and `mcp.json` follow [Agent Plugins
  1.0.0](https://github.com/agentplugins/agent-plugins-spec), whose manifest
  schema is closed; skills and MCP servers are discovered from fixed locations
  rather than declared inline.

  **Note for spec-conformant clients:** `mcp.json` no longer sets an `env` block.
  The spec expands only `${PLUGIN_ROOT}` and `${PLUGIN_DATA}`, so the previous
  `"ASANA_ACCESS_TOKEN": "${ASANA_ACCESS_TOKEN}"` entry would arrive as that
  literal string and shadow the real token. Export `ASANA_ACCESS_TOKEN` (and
  optionally `ASANA_WORKSPACE_GID`) in the environment that launches the agent.

  Claude Code reads `.mcp.json`, which still expands `${VAR}`, so a configured
  token keeps working unchanged.

  Independently, an environment value that is exactly an unexpanded reference —
  `${ASANA_ACCESS_TOKEN}` — is now treated as unset rather than as a credential.
  Hosts that cannot expand a reference forward its text verbatim, and Claude Code
  does the same when the variable is unset and has no default. That literal
  previously outranked the `ASANA_TOKEN` fallback and turned a missing token into
  a `401`; a missing credential is now reported as missing.

  `auth status` names any variable in that state under `Unexpanded`, in both text
  and JSON output, so a variable that looks configured everywhere the user checks
  does not read as an unexplained "not authenticated".

## 0.8.0

### Minor Changes

- a485520: Add custom field discovery so the GIDs that task writes are keyed by are reachable.

  `custom-field list --workspace-gid <gid>` / `asana_custom_field_list` lists a workspace's
  custom fields, and `custom-field get <gid>` / `asana_custom_field_get` returns one field
  including its `enum_options` and their GIDs. Those are the values `task create` and
  `task update` expect in `--custom-field` and `--custom-fields-json`.

  Reads only — defining or editing custom fields is not wrapped.

- 95d86c3: Add the custom field settings reads — which custom fields are attached to a given project, portfolio, goal, or team. New CLI subcommands `cyber-asana custom-field <project|portfolio|goal|team> <gid>` and four MCP tools: `asana_custom_field_list_for_project`, `asana_custom_field_list_for_portfolio`, `asana_custom_field_list_for_goal`, `asana_custom_field_list_for_team`.

  `custom-field list` covers every field in the workspace; this is the narrower answer, and usually the one you want before writing `custom_fields` on a task. Asana rejects a payload naming a field the project does not have, so a project-scoped list — each field with its type and enum options — answers "what can I set here, and with which values". The default `opt_fields` requests exactly the field GID, name, resource subtype, and enum option GIDs and names.

  Reads only. Attaching or detaching a custom field lives on the Projects API and is administration; it stays out.

- 21944fd: Add the Asana change feed: `cyber-asana event list <resource-gid>` and the `asana_event_list` MCP tool report what changed on a task, project, or goal since a sync token, instead of re-querying and diffing state.

  The sync token is returned in the response and passed back with `--sync` / `sync` on the next call — nothing is cached locally. The first call (or one with an expired token) returns no events, a fresh token, and `sync_reset: true`; that is Asana's documented "start here" handshake, not an error. When `has_more` is `true`, poll again immediately — Asana caps one token at 100 events.

- 91609eb: Add project and team membership management over Asana's unified Memberships endpoint: CLI `cyber-asana membership list|get|create|update|delete` and MCP tools `asana_membership_list`, `asana_membership_get`, `asana_membership_create`, `asana_membership_update`, `asana_membership_delete`. Agents can now answer "who is on this project?", check an assignee actually has access, and add or remove a member as part of an onboarding flow — `user list` only ever gave the whole workspace.

  `list` filters by parent (project, portfolio, goal, custom type, or custom field) and/or member (user or team); Asana needs `--resource-subtype` / `resource_subtype` when the parent is omitted, and the CLI reports any other combination as a usage error instead of a 400. `update` changes `--access-level` only — broader permission management is Asana's Roles API and stays out of scope. `delete` is idempotent.

- 83cfa6d: Add out-of-office entries, so automation can see who is away before it assigns work.

  - CLI: `ooo list|get|create|update|delete`, with `--start-date` / `--end-date` filters on the list.
  - MCP: `asana_ooo_list`, `asana_ooo_get`, `asana_ooo_create`, `asana_ooo_update`, `asana_ooo_delete`.
  - `--user-gid` / `user_gid` defaults to the authenticated user, so an unscoped call reads your own calendar.
  - `user list`, `user get`, and `user me` now suggest the matching `ooo list` call.

- fd4a143: Start a project from a project template: new CLI resource `cyber-asana project-template list|get|instantiate` and MCP tools `asana_project_template_list`, `asana_project_template_get`, `asana_project_template_instantiate`. `list` scopes to a workspace or, with `--team-gid`/`team_gid`, to a team's templates; `get` shows the template's `requested_dates`, the date variables instantiation fills in via `--requested-date <gid>=<YYYY-MM-DD>` / `requested_dates`.

  Asana builds the project asynchronously, so instantiation returns a job. `instantiate` waits for that job by default and reports the new project's GID under a bounded timeout (`--timeout` / `timeout_seconds`, default 60 seconds, polling once a second); `--no-wait` / `wait: false` returns the job GID for callers that poll themselves. A failed job and an expired wait are both errors — never a success with a missing project GID.

  Also wraps the Jobs API: `cyber-asana job get <gid>` and `asana_job_get`, so the job behind any async operation — project or task instantiation today, duplication later — can be read directly.

- e63ed53: Add `rule trigger` and the `asana_rule_trigger` MCP tool, firing an Asana automation rule that uses an "incoming web request" trigger. Takes `--resource` (the task GID) and `--action-data-json` (free-form variables the rule's action reads). Asana's `402` now surfaces as a plan limitation with exit code `7` instead of a generic failure.
- c7afec2: Add a deterministic status roll-up: `cyber-asana status overview <parent-gid>` and the `asana_status_overview` MCP tool. Given a project GID it returns that project's latest status update and its task counts; given a portfolio GID it also returns one entry per item. It takes a GID and never searches — discovery by keyword stays with the official Asana MCP's `get_status_overview`.

  A portfolio roll-up costs `3 + 2N` API calls for N items. `--limit` / `limit` caps N (default 25) and a capped roll-up reports `truncated` rather than silently dropping items. `--parent-type` / `parent_type` skips parent detection and saves one call.

- b8a6aac: Add task templates: `cyber-asana task-template list|get|instantiate` and the `asana_task_template_list`, `asana_task_template_get`, `asana_task_template_instantiate` MCP tools. A recurring checklist — a release checklist, an incident postmortem — is created in one call instead of rebuilt subtask by subtask. `list` is project-scoped, as Asana requires.

  Asana instantiates a task asynchronously and answers with a job, so `instantiate` polls that job for up to `--timeout` seconds (`timeout_seconds`, default 10) and returns it carrying `new_task` once it succeeds. `--no-wait` / `wait: false` returns the pending job immediately; a timeout returns the last job seen rather than erroring, so you always get a job GID back. On the CLI a `failed` job exits non-zero.

  Deleting a template is deliberately not wrapped — cyber-asana wraps using templates, not managing them.

- 19be9cc: Add cross-object search backed by Asana's typeahead endpoint, so a name can be turned into a GID without the official Asana MCP server: new MCP tool `asana_search_objects` and CLI command `cyber-asana search objects <resource-type> [query]`. One resource type per call (`actor`, `agent`, `custom_field`, `goal`, `portfolio`, `project`, `project_template`, `tag`, `task`, `team`, `user`), a single page capped by `--count`/`count` (1–100, default 20), and no pagination — results are ordered by relevance/recency and are explicitly not exhaustive.
- 05c636a: Read the OAuth app registration from `ASANA_API_CLIENT_ID` and `ASANA_API_CLIENT_SECRET`, which now take precedence over `ASANA_CLIENT_ID` and `ASANA_CLIENT_SECRET`.

  Asana's official hosted MCP server documents `ASANA_CLIENT_ID`/`ASANA_CLIENT_SECRET` for its own "MCP app" registration, whose tokens do not work against the REST API. `cyber-asana auth login` needs an "API app" instead, so the two can now be exported side by side. `ASANA_CLIENT_ID`/`ASANA_CLIENT_SECRET` still work as a fallback, and `--client-id`/`--client-secret` still win over both.

- f9f9928: Attach and remove files. `attachment create` uploads a local file — streamed, not
  buffered — or links an external URL with `--url`, and `attachment delete` removes an
  attachment idempotently. The MCP server gains `asana_attachment_create` and
  `asana_attachment_delete`; its `file` path is resolved on the machine running the server.

  `attachment list` and `asana_attachment_list` now accept `--parent-gid` / `parent_gid` for
  a project or project brief as well as a task. `--task-gid` and `task_gid` keep working.

- 789ef29: Report the OAuth app registration in `cyber-asana auth status`: an `App` line with the masked client id and its source, plus `App ignored` for registrations it shadows (an `app` object with `client_id_masked`, `source`, and `shadowed` under `--json` / `--toon`, `null` when none resolves). The command stays offline.

  When Asana rejects the token request with `invalid_client`, append a hint about the API-app / MCP-app distinction and `ASANA_API_CLIENT_ID` to Asana's own message.

- 4efc478: Read, edit, and delete comments. `story get|update|delete` and `comment get|update|delete`
  join the CLI, with matching `asana_story_*` and `asana_comment_*` MCP tools, so a comment
  posted by mistake can be corrected or withdrawn. Asana only permits changing comment
  stories you authored — a refusal now carries a `hint` explaining that instead of a bare
  `403` — and `delete` is idempotent.
- ab49764: Add section reordering and section-scoped task placement. `cyber-asana section move <gid> --project <gid> --insert-before|--insert-after <section-gid>` moves a section relative to another in the same project, and `cyber-asana section task add <section-gid> <task-gid>` places a task directly into a section. Both are also exposed over MCP as `asana_section_move` and `asana_section_task_add`.

### Patch Changes

- f340a16: Force `hono` to a patched version. It ships to consumers transitively through
  `@modelcontextprotocol/sdk`, which has no release depending on a fixed version yet.

## 0.7.0

### Minor Changes

- 65124ac: Make stored OAuth credentials ambient, and show the authorize URL during login.

  Every command now resolves stored credentials before dispatch and refreshes the
  access token when it is within a minute of expiring, so `auth login` is
  something you do once rather than something each later command has to know
  about. Without this, `auth login` wrote a credentials file that nothing ever
  read. Precedence is `--token` > `ASANA_ACCESS_TOKEN` > `ASANA_TOKEN` > stored
  credentials; a stored token occupies its own slot so `auth status` still names
  the true source instead of reporting it as `--token`.

  `auth status` now reports stored credentials, including the granting account
  and the expiry, and lists `credentials.json` among the ignored sources when an
  env var shadows it.

  Credential resolution never fails a command: unreadable or unrefreshable
  credentials produce a warning on stderr rather than an exception, since
  `auth login` and `auth logout` are exactly what you reach for when the
  credential is the problem.

  `auth login` prints the authorize URL to stderr before opening the browser. On
  WSL and headless machines the opener is often a no-op, and without the URL the
  command simply appeared to hang.

- f62a57b: Accept `--client-id` and `--client-secret` on `auth login`, `auth token`, and
  `auth logout`, so trying OAuth needs no edits to a shell profile or
  `settings.json`. Precedence is flags > `ASANA_CLIENT_ID` / `ASANA_CLIENT_SECRET`

  > `settings.json`, resolved per field, and `auth status` continues to name the
  > source that won.

  A secret passed as an argument is captured by shell history and visible in the
  process list, so the flag help and the readme both point at the environment
  variables for ongoing use.

- 49c9941: Add `cyber-asana auth login` — OAuth authorization through the browser.

  cyber-asana authenticates against **your own** Asana app rather than a shipped
  registration, so no third party's OAuth app sits between you and your data. Set
  `ASANA_CLIENT_ID` / `ASANA_CLIENT_SECRET` (or write them to `settings.json`) and
  run `auth login`. The consent redirect is caught by a one-shot server bound to
  `127.0.0.1` — the authorization code arrives in a query string, so nothing off
  the machine can reach the socket that receives it. PKCE and `state` are used
  throughout.

  Credentials are stored under `$XDG_CONFIG_HOME/cyber-asana`, split by owner:
  `settings.json` is yours and hand-edited, `credentials.json` is the CLI's and
  rewritten on every refresh. Both are `0600`.

  `--no-store` runs the flow and prints the access token instead of saving it,
  for one-off shells and CI. It emits only the hour-long access token; the
  long-lived refresh token needs `--include-refresh-token`. `--raw` prints the
  bare token for `$(...)` substitution.

  A personal access token remains the documented happy path for a single user.

- 2b62e10: Add `auth login --manual` for the out-of-band flow, `--redirect-uri` for an
  explicitly registered redirect URL, and a clear message when the callback port
  is taken.

  Asana requires redirect URLs to be `https` and documents
  `urn:ietf:wg:oauth:2.0:oob` for native and command-line apps, so a loopback
  `http://localhost` URL is not always registrable — the flow then fails with
  "The redirect_uri parameter does not match a valid url for the application".
  `--manual` runs the documented path instead: Asana displays the code, you paste
  it, and no local port is opened. It also works over SSH.

  `--redirect-uri` covers apps registered against some other URL, and the
  callback listener binds the port named by that URL.

  A callback port already held by an earlier login previously crashed with an
  unhandled EADDRINUSE stack trace; it now explains what is holding the port and
  what to do about it.

- 31652d4: Add `cyber-asana auth status` — a credential diagnostic that works when the
  credential does not.

  `user me` answers "who am I to Asana?" and needs a working token to answer at
  all. `auth status` answers "what will this process authenticate with?", so it
  reads local state only, never calls the API, and exits `0` even when nothing is
  configured (`authenticated: false`). When an agent hits a `401`, this is the
  command that still responds.

  It names the winning source (`--token` > `ASANA_ACCESS_TOKEN` > `ASANA_TOKEN`)
  and lists the sources being shadowed — a stale env var silently overriding a
  newer one was previously indistinguishable from a bad token. Tokens are shown
  masked, in text, `--json`, and `--toon`.

- 7ea5eaf: Add `cyber-asana auth token` and `cyber-asana auth logout`.

  `auth token` prints the stored access token for piping into other tools, and
  refreshes it first when it is within a minute of expiring — so what it prints
  is always usable, and the refreshed token is persisted rather than discarded.
  Text output is the bare token and nothing else, so `$(...)` substitution works.

  `auth logout` revokes the grant with Asana and then deletes the local
  credentials. The order is load-bearing: Asana revokes only refresh tokens, so
  once the file is gone there is nothing left to revoke with. If revocation
  fails the credentials are still deleted and the output says the grant may
  still be live, with the link to remove it. `--local` skips revocation, and
  logging out twice reports "not logged in" rather than failing.

## 0.6.0

### Minor Changes

- 4d692be: Make the CLI and MCP server follow the 10 agent-friendly CLI principles:

  - **Token-efficient output** — new `--toon` flag emits compact TOON (~40% fewer
    tokens than JSON); opt-in `CYBER_ASANA_MCP_FORMAT=toon` does the same for every
    MCP tool result.
  - **Minimal default schemas** — task lists request only `gid,name,completed,due_on`
    by default (also fixes previously-blank Done/Due columns).
  - **Content truncation** — large task notes are truncated with a size hint; `--full`
    restores the complete value.
  - **Definitive empty states** — empty results print `0 results` instead of `(none)`.
  - **Pre-computed aggregates & next steps** — task lists print a count summary and
    follow-up command suggestions (text mode only).
  - **Structured errors & exit codes** — errors are structured under `--json`/`--toon`
    and map to distinct exit codes (auth, forbidden, not found, rate limited, config).
  - **Content first** — running with no arguments shows live data (the authenticated
    user) instead of help text.
  - **Consistent help** — concise examples in top-level and per-resource `--help`.

- c25ad46: Roll the agent-friendly output conventions out from the `tasks` domain to the
  whole CLI, and fix two contract violations.

  Fixes:

  - **Mutation acknowledgements honor `--json`/`--toon`.** Deletes and relationship
    mutations across tasks, projects, goals, tags, sections, status, and portfolios
    printed prose regardless of the requested format. All 15 sites now emit a
    structured payload.
  - **The `Next offset:` hint is gated to text mode**, like the summary and
    next-step helpers.

  Rollout:

  - **Minimal default schemas** — every list command now requests a small default
    field set when the caller gives no `--opt-fields`.
  - **Count summaries and next-step hints** on every list command, not just tasks.
  - **Truncation** applies to project notes, status update bodies, and comment
    bodies, so the documented `--full` flag is meaningful beyond task notes.
  - **Empty states name the entity** — `0 tasks found` rather than a bare
    `0 results`.
  - **Self-correcting usage errors** — an unknown flag or subcommand now reports
    the flags that command accepts plus a `--help` pointer, and exits `2`.
  - **Idempotent deletes** — deleting something already gone succeeds and reports
    `already_absent: true` instead of failing with a 404.
  - **Usage examples in every resource group's `--help`**, and `bin`,
    `description`, and `version` lines on the bare-invocation home view.
  - **New `cyber-asana setup hook`** installs a SessionStart hook so an agent
    session opens with live Asana context. Installing twice is a no-op.

### Patch Changes

- 8ca4d9f: Update dependencies. Notably `asana` to 3.1.12 and `@modelcontextprotocol/sdk`
  to 1.30.0.
- 3f3607c: Fix `story create --html-text` reporting a locally-rejected payload as
  `Asana rejected html_text: ...`. The local shape check now runs outside the
  try/catch that wraps the Asana call, so a payload that never left the machine
  keeps its local error message instead of being attributed to Asana.
- 14d1e58: Fix `story list` ignoring `--full` on the `Text` column. The 60-character cut
  now goes through the shared `truncate()` helper, so truncated text carries a
  size hint and `--full` prints the whole comment — matching every other
  free-text field in the package.
- 949a8c4: Fix `task subtask list` include flags (`--assignee-email`, `--follower-emails`,
  `--num-subtasks`, `--custom-fields`) suppressing the default `gid,name,completed,due_on`
  field set, which left the Name/Done/Due columns blank. The flags now add to the field
  set — the caller's `--opt-fields` when given, the default when not.
- 877f348: Fix `task create` sending followers twice. The followers already ride the
  `POST /tasks` create body, so the extra `addFollowers` request was redundant —
  it is gone. Creating a task with followers now makes exactly one round trip and
  returns the create response instead of the follower-addition response.

## 0.5.0

### Minor Changes

- a27ba3d: feat: add status updates and portfolio items via REST

  Adds an `asana_status_*` toolset (list, get, create, delete) for status updates
  on projects, portfolios, and goals, plus `asana_portfolio_item_list` for listing
  the items in a portfolio. Both are also available as `status` and `portfolio
items` CLI commands. These close the official MCP gaps for
  `get_status_overview`, `create_project_status_update`, and
  `get_items_for_portfolio`.

- e3870df: feat(tasks): return html_notes by default and guide agents to use it

## 0.4.1

### Patch Changes

- aff1e0d: Fix polynomial ReDoS vulnerability in HTML tag validation regex.

## 0.4.0

### Minor Changes

- 042e2ca: Add `config list` subcommand as an alias for `config show`.

## 0.3.2

### Patch Changes

- e1cc84d: Fix the preferred cyber-asana token variable name to `ASANA_ACCESS_TOKEN`, while keeping `ASANA_TOKEN` as a deprecated fallback.

## 0.3.1

### Patch Changes

- 35769bc: Prefer `ASANA_ASSESS_TOKEN` and `ASANA_WORKSPACE_GID` for cyber-asana configuration, while keeping `ASANA_TOKEN` and `ASANA_WORKSPACE` as deprecated fallbacks.

## 0.3.0

### Minor Changes

- f9e1dcc: Add `url parse` CLI command and `asana_url_parse` MCP tool to extract workspace and project GIDs from Asana URLs without API calls.
- 5607d24: Add repo project registry (`.agents/cyber-asana.json`) with `config` CLI commands for add, resolve, sync, and show. Generalize create-asana-task skill for task creation with or without URLs.

## 0.2.0

### Minor Changes

- 952965b: Add batch task lookup by GID via Asana's `/batch` API, including MCP support and manual system tests.
- 6b3e45f: Add `task my-tasks` CLI command and `asana_task_my_tasks` MCP tool to list the authenticated user's My Tasks. Supports `--completed-since`, pagination, and `--opt-fields`.
- 2f073b2: Add pagination and `opt_fields` options to list commands and MCP list tools.
- 3a79c4e: Add `project search` and `asana_project_search` support for searching projects by name pattern and Asana project search filters.
- 51d5d86: Add `project counts` CLI and `asana_project_counts` MCP support for project task counts.
- 2f614ac: Add subtask list and create operations: `task subtask-list <task-gid>` CLI command, `task subtask-create <task-gid> <name>` CLI command, `asana_task_subtask_list` MCP tool, and `asana_task_subtask_create` MCP tool.
- e2b5805: Add injectable `stories` and `tags` gateways plus shared-client composition helpers for cleaner testing and runtime wiring.
- 827b42a: Add default list page sizes and fetch-all pagination options with page caps.
- dceb4f2: Add richer project create and update fields, including rich notes, privacy, default view, and explicit date clearing for projects and tasks.
- 0645b1c: Expand `task search` filters to cover the full Asana search API: `.not` and `.all` variants for assignee, project, section, and tag; portfolio, follower, created-by, assigned-by, liked-by, and commented-on-by filters; and date-range filters for due, start, created, completed, and modified dates. All new filters are exposed in both the CLI and the MCP tool.
- 0061a5d: Add task create and update support for HTML notes, parent relationships, resource subtype, custom fields, follower management, and multi-project creation.
- 8469089: Add `create*Api` factory functions and `*Gateway` types for all remaining domains (workspaces, sections, users, teams, attachments, portfolios, goals, tasks, projects).

  Each domain now exposes a `create*Api(gateway)` factory that accepts an injected gateway, enabling use without the Asana SDK or real API calls. The Asana-backed `createAsana*Gateway(client)` factory is also exported for runtime composition.

- d72e6bc: Add `createRuntimeContext`, `registerCliCommands`, and `registerMcpTools` for composing a shared Asana client across all domain APIs. Fix CLI and MCP to report the package version from `package.json`.
- 4850ead: Add tag update/delete, task-tag relationship commands, and formatted story comment support with `html_text` validation.

## 0.1.0

### Minor Changes

- b6a34b0: Initial release of `cyber-asana` — an Asana CLI and MCP server for AI agents.

  **CLI** (`cyber-asana <resource> <action>`):

  - Covers all major Asana resources: workspaces, projects, tasks, sections, users, teams, portfolios, goals, tags, attachments, and stories
  - Human-readable output by default (key-value for single items, table for lists); pass `--json` for raw API JSON
  - `ASANA_TOKEN` env var for authentication; `--token` flag overrides per invocation
  - `ASANA_WORKSPACE` env var for default workspace GID; `--workspace` flag overrides per invocation
  - Clear setup instructions printed when `ASANA_TOKEN` is missing

  **MCP server** (`node dist/mcp.js`, stdio transport):

  - Exposes all CLI operations as MCP tools named `asana_<resource>_<action>`
  - Drop-in for any MCP-compatible AI agent host
