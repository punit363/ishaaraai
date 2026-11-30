/** Leave the final sign visible, then lower the hands and let the damped springs settle. */
export const REST_HOLD = 0.3;
export const REST_BLEND = 0.45;
export const MAX_TURN_EXTENSION = 0.12;
export const REST_SETTLE = 0.45;
export const PLAYBACK_TAIL = REST_HOLD + REST_BLEND + MAX_TURN_EXTENSION + REST_SETTLE;
