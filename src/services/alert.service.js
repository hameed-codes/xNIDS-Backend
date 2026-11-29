import pool from "../db/pool.js";

export const createAlert = async (data) => {
    const client = await pool.connect();

    try {

        await client.query('BEGIN');

        const alertResult = await client.query(
            'INSERT INTO alerts (timestamp, source_ip, destination_ip, source_port, destination_port, protocol, predicted_class, confidence, severity, explanation) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *',
            [
                data.timestamp,
                data.source_ip,
                data.destination_ip,
                data.source_port,
                data.destination_port,
                data.protocol,
                data.predicted_class,
                data.confidence,
                data.severity,
                data.explanation,
            ]
        );

        const alert = alertResult.rows[0];

        const values = [];
        const placeholders = data.top_shap_features.map((f, i) => {
            const n = i * 5;
            values.push(alert.id, f.rank, f.feature, f.feature_value, f.shap_value);
            return `($${n + 1}, $${n + 2}, $${n + 3}, $${n + 4}, $${n + 5})`;
        });

        await client.query(
            `INSERT INTO alert_features (alert_id, rank, feature_name, feature_value, shap_value) VALUES ${placeholders.join(', ')}`,
            values
        );

        await client.query('COMMIT');
        return alert;

    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }

}