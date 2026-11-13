"use client";

// Google Traduction remplace les nœuds texte par des <font>, ce qui fait échouer
// removeChild / insertBefore de React ("NotFoundError"). On rend ces deux appels
// tolérants quand le nœud n'est plus un enfant du parent attendu.
if (typeof window !== "undefined" && typeof Node === "function") {
    const proto = Node.prototype as Node & { __translateSafe?: boolean };

    if (!proto.__translateSafe) {
        proto.__translateSafe = true;

        const originalRemoveChild = proto.removeChild;
        proto.removeChild = function <T extends Node>(this: Node, child: T): T {
            if (child.parentNode !== this) {
                return child;
            }
            return originalRemoveChild.call(this, child) as T;
        };

        const originalInsertBefore = proto.insertBefore;
        proto.insertBefore = function <T extends Node>(
            this: Node,
            newNode: T,
            referenceNode: Node | null,
        ): T {
            if (referenceNode && referenceNode.parentNode !== this) {
                return newNode;
            }
            return originalInsertBefore.call(this, newNode, referenceNode) as T;
        };
    }
}

export function TranslateSafe() {
    return null;
}
