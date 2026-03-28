---
name: plugin
description: Manage Claude Code plugins — list installed plugins, add plugins, remove plugins, and manage the plugin blocklist. Use when the user wants to install, uninstall, list, or blocklist Claude Code plugins.
---

# Plugin Management Skill for Claude Code

Manage Claude Code plugins: list, add, remove, and blocklist plugins.

## Plugin System Overview

Claude Code plugins extend functionality and are stored/managed in `~/.claude/plugins/`. The blocklist at `~/.claude/plugins/blocklist.json` prevents specific plugins from being loaded.

### Plugin identifier format
`<plugin-name>@<marketplace>`

Examples:
- `code-review@claude-plugins-official`
- `my-tool@community-marketplace`

## Commands

The user will typically ask to do one of the following. Make a todo list and work through it.

---

### List Plugins

Read `~/.claude/plugins/blocklist.json` and display:
- All blocklisted plugins (name, marketplace, date added, reason)
- Inform the user these plugins are currently blocked from loading

---

### Add Plugin to Blocklist

When the user wants to block a plugin:

1. Read `~/.claude/plugins/blocklist.json`
2. Check if the plugin is already in the list
3. Append a new entry:

```json
{
  "plugin": "<name>@<marketplace>",
  "added_at": "<ISO 8601 timestamp>",
  "reason": "<reason provided by user>",
  "text": "<optional description>"
}
```

4. Write the updated file back
5. Confirm to the user that the plugin is now blocklisted

---

### Remove Plugin from Blocklist

When the user wants to unblock a plugin:

1. Read `~/.claude/plugins/blocklist.json`
2. Find the matching entry by plugin identifier
3. Remove it from the `plugins` array
4. Update `fetchedAt` to the current timestamp
5. Write the updated file back
6. Confirm removal to the user

---

### Show Plugin Info

Display details for a specific plugin from the blocklist:
- Plugin identifier
- Date added
- Reason for blocking
- Description text

---

## File Format

`~/.claude/plugins/blocklist.json`:

```json
{
  "fetchedAt": "2026-01-01T00:00:00.000Z",
  "plugins": [
    {
      "plugin": "plugin-name@marketplace",
      "added_at": "2026-01-01T00:00:00.000Z",
      "reason": "reason for blocking",
      "text": "optional description"
    }
  ]
}
```

## Wrap Up

After completing any plugin management task, summarize:
- What action was taken
- Which plugin(s) were affected
- Current state of the blocklist (count of blocked plugins)
