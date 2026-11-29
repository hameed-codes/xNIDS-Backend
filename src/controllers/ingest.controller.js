import * as alertService from '../services/alert.service.js'
import { getIO } from '../sockets/index.js';

export const ingestAlert = async (req, res) => {
    const alert = await alertService.createAlert(req.body);

    try {
        getIO().emit('alert:new', {
            id: Number(alert.id),
            timestamp: alert.timestamp,
            source_ip: alert.source_ip,
            destination_ip: alert.destination_ip,
            predicted_class: alert.predicted_class,
            confidence: alert.confidence,
            severity: alert.severity,
            explanation: alert.explanation,
        })
    } catch (err) {
        console.error('Socket emit failed:', err.message);
    }

    res.status(201).json({
        success: true,
        data: {
            id: Number(alert.id)
        }
    });

}