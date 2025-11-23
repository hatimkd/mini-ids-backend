import mongoose from "mongoose";

const LogSchema = new mongoose.Schema({
    type: { type: String, required: true },            // SSH_FAIL, SSH_OK, SCAN_ALERT, SUDO_FAIL…
    source_ip: { type: String, required: true },
    message: { type: String, required: true },
    details: { type: Object, default: {} },
}, { timestamps: true });

export default mongoose.model("Log", LogSchema);
