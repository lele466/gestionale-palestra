import { useState } from "react";

export default function FormIscritto({ aggiungiIscritto }) {

    const [form, setForm] = useState({
        nome: "",
        cognome: "",
        eta: "",
        abbonamento: "mensile",
        costo: ""
    });

    // aggiorna il campo corrispondente nel form
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        // controllo che i campi non siano vuoti
        if (!form.nome || !form.cognome || !form.eta || !form.costo) return;

        // converto eta e costo in numeri prima di inviare
        aggiungiIscritto({
            ...form,
            eta: Number(form.eta),
            costo: Number(form.costo)
        });

        // reset del form dopo l'invio
        setForm({ nome: "", cognome: "", eta: "", abbonamento: "mensile", costo: "" });
    }

    return (
        <>
            <h2>Aggiungi Iscritto</h2>
            <form onSubmit={handleSubmit}>
                <input
                    name="nome"
                    placeholder="Nome"
                    value={form.nome}
                    onChange={handleChange}
                />
                <input
                    name="cognome"
                    placeholder="Cognome"
                    value={form.cognome}
                    onChange={handleChange}
                />
                <input
                    name="eta"
                    type="number"
                    placeholder="Età"
                    value={form.eta}
                    onChange={handleChange}
                />
                <select
                    name="abbonamento"
                    value={form.abbonamento}
                    onChange={handleChange}
                >
                    <option value="mensile">Mensile</option>
                    <option value="annuale">Annuale</option>
                </select>
                <input
                    name="costo"
                    type="number"
                    placeholder="Costo (€)"
                    value={form.costo}
                    onChange={handleChange}
                />
                <button type="submit">Aggiungi</button>
            </form>
        </>
    );
}