import { toast as sonnerToast } from "sonner";

// Google Traduction remplace les nœuds texte par des <font>. Envelopper le message
// dans un <span> évite que React perde son nœud lors du démontage du toast.
type Msg = Parameters<typeof sonnerToast>[0];
type Opts = Parameters<typeof sonnerToast>[1];

const wrap = (m: Msg) => (typeof m === "string" ? <span>{m}</span> : m);

export const toast = Object.assign(
    (m: Msg, o?: Opts) => sonnerToast(wrap(m), o),
    {
        success: (m: Msg, o?: Opts) => sonnerToast.success(wrap(m), o),
        error: (m: Msg, o?: Opts) => sonnerToast.error(wrap(m), o),
        info: (m: Msg, o?: Opts) => sonnerToast.info(wrap(m), o),
        warning: (m: Msg, o?: Opts) => sonnerToast.warning(wrap(m), o),
        dismiss: sonnerToast.dismiss,
    },
);
