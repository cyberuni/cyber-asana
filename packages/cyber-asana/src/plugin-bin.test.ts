import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Claude Code puts a plugin's `bin/` folder on PATH while the plugin is enabled. An npm-sourced
 * plugin is unpacked without running npm's install, so the package.json `bin` field creates no
 * link there: the plugin needs its own `bin/cyber-asana`, and it must be published.
 */

const packageRoot = path.resolve(import.meta.dirname, '..')
const shim = path.join(packageRoot, 'bin', 'cyber-asana')

describe('the plugin bin folder', () => {
	it('publishes bin', () => {
		const { files } = JSON.parse(readFileSync(path.join(packageRoot, 'package.json'), 'utf8')) as { files: string[] }
		expect(files).toContain('bin')
	})

	it('ships an executable bin/cyber-asana that is a script, not a symlink', () => {
		expect(existsSync(shim)).toBe(true)
		expect(statSync(shim).mode & 0o111).not.toBe(0)
		expect(readFileSync(shim, 'utf8').startsWith('#!')).toBe(true)
	})

	it.skipIf(!existsSync(path.join(packageRoot, 'dist', 'cli.js')))(
		'runs the built CLI from any working directory',
		() => {
			const result = spawnSync(shim, ['--version'], { cwd: path.sep, encoding: 'utf8' })
			expect(result.status).toBe(0)
			expect(result.stdout.trim()).toMatch(/^\d+\.\d+\.\d+/)
		},
	)
})
