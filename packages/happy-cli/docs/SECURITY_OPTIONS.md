# Happy CLI Security Options

This document describes the security options available in happy-cli that can be configured in `~/.happy/settings.json`.

## Available Options

### 1. Disable Daemon Session Spawning

Prevents the daemon from spawning new sessions via remote control (mobile/web app).

**Setting:**
```json
{
  "security": {
    "disableDaemonSessionSpawn": true
  }
}
```

**Behavior:**
- When enabled, any attempt to spawn a new session through the daemon (via mobile or web app) will be rejected with an error message.
- Local terminal sessions (`happy` command) are not affected.
- Useful for preventing unauthorized session creation from remote devices.

### 2. Disable Auto-Update

Prevents the daemon from automatically restarting when a CLI version mismatch is detected.

**Setting:**
```json
{
  "security": {
    "disableAutoUpdate": true
  }
}
```

**Behavior:**
- When enabled, the daemon will continue running even if the installed CLI version differs from the daemon's version.
- The daemon will log the version mismatch but will not automatically restart.
- Useful for custom builds or when you want to control when updates are applied.

### 3. Combined Configuration

You can enable both options together:

```json
{
  "security": {
    "disableDaemonSessionSpawn": true,
    "disableAutoUpdate": true
  }
}
```

## Custom Version Suffix

The CLI version now includes a `-custom0` suffix (e.g., `0.14.0-0-custom0`) to distinguish custom builds.

**Version Comparison:**
- Version comparisons ignore custom suffixes (`-custom0`, `-custom1`, etc.)
- This allows version mismatch detection to work correctly even with custom builds
- Examples:
  - `0.14.0-0-custom0` matches `0.14.0-0`
  - `0.14.0-0-custom0` matches `0.14.0-0-custom1`
  - `0.14.0-0-custom0` does NOT match `0.14.0-1`

## Configuration Location

Settings are stored in:
- **Default:** `~/.happy/settings.json`
- **Custom:** Set via `HAPPY_HOME_DIR` environment variable

## Example Configuration

Full example of `~/.happy/settings.json` with security options:

```json
{
  "schemaVersion": 2,
  "onboardingCompleted": true,
  "machineId": "your-machine-id",
  "profiles": [],
  "localEnvironmentVariables": {},
  "security": {
    "disableDaemonSessionSpawn": true,
    "disableAutoUpdate": true
  }
}
```

## Implementation Details

### Version Comparison Utility

The version comparison logic is implemented in `src/utils/version.ts`:

- `normalizeVersion(version)`: Removes `-customN` suffixes from version strings
- `compareVersionsIgnoringSuffix(v1, v2)`: Compares versions ignoring custom suffixes

### Daemon Session Spawning

When `disableDaemonSessionSpawn` is enabled:
- The daemon's `spawnSession` function checks the setting before spawning
- Returns an error with a descriptive message if spawning is disabled
- Error message includes instructions to modify `settings.json`

### Auto-Update Behavior

When `disableAutoUpdate` is enabled:
- The daemon's heartbeat check detects version mismatches
- Logs the mismatch but does not trigger automatic restart
- The daemon continues running with the current version

## Security Considerations

- **Session Spawning:** Disabling daemon session spawning provides additional control over remote access but doesn't affect local terminal usage.
- **Auto-Update:** Disabling auto-update means you're responsible for manually updating and restarting the daemon when needed.
- **Settings File:** The `~/.happy/settings.json` file should have appropriate file permissions to prevent unauthorized modifications.

## Troubleshooting

### How to enable daemon session spawning after disabling it

Edit `~/.happy/settings.json` and either:
1. Set `disableDaemonSessionSpawn` to `false`
2. Remove the entire `security` section
3. Delete the settings file (it will be recreated with defaults)

### How to re-enable auto-update

Edit `~/.happy/settings.json` and either:
1. Set `disableAutoUpdate` to `false`
2. Remove the entire `security` section

### Version mismatch persists

If you've disabled auto-update and want to update:
1. Stop the daemon: `happy daemon stop`
2. Update the CLI: `npm install -g happy-coder@latest` (or equivalent)
3. Start the daemon: `happy daemon start`
