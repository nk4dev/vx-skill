import { test, expect, describe } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { getAvailableSkills } from '../index';

describe('vx-skill validation', () => {
  test('discovers vx3 and vx skills', () => {
    const skills = getAvailableSkills();
    const names = skills.map((s) => s.name).sort();

    expect(names).toEqual(['vx', 'vx3']);
    for (const skill of skills) {
      expect(skill.description.length).toBeGreaterThan(10);
      expect(skill.description).not.toContain('\n');
    }
  });

  test('vx3 SKILL.md has valid frontmatter and essential sections', () => {
    const vx3Path = path.resolve(import.meta.dir, '../skills/vx3/SKILL.md');
    expect(fs.existsSync(vx3Path)).toBe(true);

    const content = fs.readFileSync(vx3Path, 'utf-8');
    expect(content.startsWith('---')).toBe(true);
    expect(content).toContain('name: vx3');
    expect(content).toContain('description:');
    expect(content).toContain('vx3@0.1.5');
    expect(content).not.toContain('vx3 deploy');
    expect(content).toContain('vx3 compile');
    expect(content).toContain('vx3 pay');
    expect(content).toContain('mintNFT');
    expect(content).not.toContain('vx3 nft mint');
    expect(content).toContain('vx3 api');
    expect(content).toContain('vx3 dash');
  });

  test('vx3 reference files exist and are non-empty', () => {
    const refsDir = path.resolve(import.meta.dir, '../skills/vx3/references');
    const expectedFiles = ['cli.md', 'sdk.md', 'react.md', 'vxc.md', 'config.md'];

    for (const file of expectedFiles) {
      const filePath = path.join(refsDir, file);
      expect(fs.existsSync(filePath)).toBe(true);
      const stat = fs.statSync(filePath);
      expect(stat.size).toBeGreaterThan(100);
    }
  });

  test('vx alias SKILL.md has valid frontmatter and references vx3', () => {
    const vxPath = path.resolve(import.meta.dir, '../skills/vx/SKILL.md');
    expect(fs.existsSync(vxPath)).toBe(true);

    const content = fs.readFileSync(vxPath, 'utf-8');
    expect(content).toContain('name: vx');
    expect(content).toContain('vx3');
    expect(content).not.toContain('vx3 nft mint');
  });

  test('unrelated system skill directory is absent', () => {
    const systemDir = path.resolve(import.meta.dir, '../skills/system');
    expect(fs.existsSync(systemDir)).toBe(false);
  });
});
