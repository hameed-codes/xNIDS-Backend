import { z } from "zod";

const featureSchema = z.object({
    rank: z.number().int().min(1).max(10),
    feature: z.string().trim().min(1).max(100),
    feature_value: z.number().finite(),
    shap_value: z.number().finite(),
})

const ip = z.union([z.ipv4(), z.ipv6()]);
const port = z.number().int().min(0).max(65535);

export const alertSchema = z.object({
    timestamp: z.iso.datetime({ offset: true }),
    source_ip: ip,
    destination_ip: ip,
    source_port: port,
    destination_port: port,
    protocol: z.string().trim().min(1).max(10),
    predicted_class: z.string().trim().min(1).max(50),
    confidence: z.number().min(0).max(1),
    severity: z.enum(['Low', 'Medium', 'High', 'Critical']),
    explanation: z.string().trim().min(1),
    top_shap_features: z.array(featureSchema).length(10).refine((f) => new Set(f.map((x) => x.rank)).size === 10, 'Ranks must be unique')
}).strict();