import type { ProfileData } from '../data/loadProfile';

/** 04: each skill with the projects that prove it; a skill with no project cannot appear. */
export function SkillsProof({ skills }: { skills: ProfileData['skills'] }) {
  return (
    <section aria-labelledby="skills" className="section">
      <h2 id="skills"><span className="n orange">04</span> Skills, with proof</h2>
      <table className="skills">
        <caption className="sr-only">Skills and the projects that prove them</caption>
        <thead className="sr-only"><tr><th scope="col">Skill</th><th scope="col">Proof</th></tr></thead>
        <tbody>
          {skills.map((s) => (
            <tr key={s.skill}>
              <th scope="row">{s.skill}</th>
              <td>
                <ul className="chips">
                  {s.projects.map((slug) => <li key={slug}><a className="chip blue" href={`#project-${slug}`}>{slug}</a></li>)}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
