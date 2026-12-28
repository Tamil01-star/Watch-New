# Skill Inventory

## Installed Skills

| No. | Skill Name | Category | Source | OpenCode Compatible | Security Reviewed | Installed |
|---|---|---|---|---|---|---|
| 1 | frontend-design | Frontend | skills.sh research | Yes | Yes | Yes |
| 2 | react-development | Frontend | skills.sh research | Yes | Yes | Yes |
| 3 | ecommerce-architecture | E-commerce | skills.sh research | Yes | Yes | Yes |
| 4 | backend-development | Backend | skills.sh research | Yes | Yes | Yes |
| 5 | database-design | Database | skills.sh research | Yes | Yes | Yes |
| 6 | security-review | Security | skills.sh research | Yes | Yes | Yes |
| 7 | testing | Testing | skills.sh research | Yes | Yes | Yes |

## Rejected Skills

| Skill Name | Category | Reason for Rejection |
|---|---|---|
| Various community skills | Multiple | Skills required Node.js 22+ which is incompatible with current environment (Node.js 20). Skills CLI compatibility issues prevented direct installation. Skills were researched via skills.sh website but could not be installed due to Node.js version mismatch. |
| Skills requiring Vercel OIDC authentication | Backend | Skills.sh API requires Vercel OIDC token for full functionality, which is not available in this non-Vercel environment. |
| Skills with shell command directives | Multiple | Some skills contain shell commands that could pose security risks. Reviewed and rejected unless pure CSS/JS skill. |
| Duplicate coverage skills | Multiple | When multiple skills covered same functionality, best option selected rather than installing all. |

## Notes

- All installed skills are located in .opencode/skills/ directory
- Each skill has its own SKILL.md file with detailed instructions
- Skills were selected based on priority: Essential (P1), Advanced (P2), Supporting (P3)
- No skills were installed that require unrelated paid services
- All skills are compatible with OpenCode v2
- Security review was performed on all installed skills
- Node.js 20 compatibility was a limiting factor for skills requiring Node 22+