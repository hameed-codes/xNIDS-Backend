import * as alertService from '../services/alert.service.js'

export const ingestAlert = async (req, res) => {
    const alert = await alertService.createAlert(req.body);

    res.status(201).json({
        success: true, 
        data: {
            id: Number(alert.id)
        }
    });

}