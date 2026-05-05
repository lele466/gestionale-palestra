export default function TabellaIscritti({ listaIscritti = [], eliminaIscritto }) {

    const totale = listaIscritti.reduce((acc, i) => acc + Number(i.costo), 0);
    const medio = listaIscritti.length > 0 ? (totale / listaIscritti.length).toFixed(2) : 0;

    return (
        <>
            <h2>Statistiche</h2>
            <p>👥 Numero iscritti: <strong>{listaIscritti.length}</strong></p>
            <p>💰 Costo totale: <strong>€ {totale.toFixed(2)}</strong></p>
            <p>📊 Costo medio: <strong>€ {medio}</strong></p>

            <h2>Lista Iscritti</h2>
            <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Cognome</th>
                        <th>Età</th>
                        <th>Abbonamento</th>
                        <th>Costo</th>
                        <th>Azioni</th>
                    </tr>
                </thead>
                <tbody>
                    {listaIscritti.map((iscritto) => (
                        <tr key={iscritto.id}>
                            <td>{iscritto.nome}</td>
                            <td>{iscritto.cognome}</td>
                            <td>{iscritto.eta}</td>
                            <td>{iscritto.abbonamento}</td>
                            <td>€ {iscritto.costo}</td>
                            <td>
                                <button onClick={() => eliminaIscritto(iscritto.id)}>
                                    🗑 Elimina
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}