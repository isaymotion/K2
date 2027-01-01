/*
 * Diagnostic decision helpers. Each helper is a small decision tree.
 * Node options point to another node id, or to "r:<resultId>".
 * Every option has a `note` that becomes one line of the reasoning trail.
 * Each helper names its chapter. None yet: they are added with the sections they come from.
 */
KS.helpers = (KS.helpers || []).concat([]);
