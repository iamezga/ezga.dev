import { useApp } from '../context/AppContext';

export function CookiePolicyPage() {
    const { t } = useApp();
    const { page } = t.cookies;

    return (
        <main id="main" className="legal-page">
            <div className="container legal-inner">
                <h1>{page.title}</h1>
                <p className="legal-intro">{page.intro}</p>
                {page.sections.map((section, i) => (
                    <section key={section.heading} className="legal-section">
                        <h2>{section.heading}</h2>
                        {section.body && <p>{section.body}</p>}
                        {i === 1 && (
                            <table className="cookie-table">
                                <thead>
                                    <tr>
                                        {page.tableHeaders.map((h) => (
                                            <th key={h}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {page.rows.map((row) => (
                                        <tr key={row.name}>
                                            <td>{row.name}</td>
                                            <td>{row.provider}</td>
                                            <td>{row.purpose}</td>
                                            <td>{row.duration}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </section>
                ))}
            </div>
        </main>
    );
}
