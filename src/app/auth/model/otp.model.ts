import { model, Schema } from 'mongoose'

export enum EOTPType {
    REGISTER = "register",
    RESET_PASSWORD = "reset-password",
    FORGET_PASSWORD = "forget-password"
}
const otpSchema = new Schema({
    code: { type: String, required: true, match: /^\d{6}$/ },
    email: { type: String, required: true, lowercase: true, trim: true },
    type: { type: String, enum: EOTPType, required: true, default: EOTPType.REGISTER },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
}, {
    timestamps: {
        createdAt: true,
        updatedAt: false,
    }
})
otpSchema.index(
    { email: 1, type: 1 },
    { unique: true }
);

export const OTP = model('OTP', otpSchema)