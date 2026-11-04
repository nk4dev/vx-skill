import path from 'node:path';
import fs from 'node:fs';

export interface SkillInfo {
  name: string;
  path: string;
  skillFilePath: string;
  description: string;
}

const SKILLS_DIR = path.resolve(import.meta.dir, 'skills');

/**
 * Returns a list of all available agent skills in this repository.
 */
export function getAvailableSkills(): SkillInfo[] {
  if (!fs.existsSync(SKILLS_DIR)) {
    return [];
  }

  const entries = fs.readdirSync(SKILLS_DIR, { withFileTypes: true });
  const skills: SkillInfo[] = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const skillFile = path.join(SKILLS_DIR, entry.name, 'SKILL.md');
      if (fs.existsSync(skillFile)) {
        const content = fs.readFileSync(skillFile, 'utf-8');
        const descMatch = content.match(/description:\s*([^\n\r]+)/);
        const description = descMatch ? descMatch[1].trim() : '';

        skills.push({
          name: entry.name,
          path: path.join(SKILLS_DIR, entry.name),
          skillFilePath: skillFile,
          description,
        });
      }
    }
  }

  return skills;
}

/**
 * CLI execution: prints available skills and their locations
 */
if (import.meta.main) {
  console.log('⚡ VX Agent Skills');
  console.log('=================');
  const skills = getAvailableSkills();
  for (const s of skills) {
    console.log(`\n• [${s.name}]`);
    console.log(`  Path: ${s.skillFilePath}`);
    console.log(`  Desc: ${s.description}`);
  }
  console.log('\nInstall via skills CLI:');
  console.log('  npx skills add nk4dev/vx-skill');
}
