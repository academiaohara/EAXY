export type InclineParameters = {
  mass: number;
  angleDeg: number;
  friction: number;
};

export type InclineMotionState = {
  /** Recorrido hacia el pie del plano, en metros. */
  position: number;
  /** Positivo hacia abajo por el plano, en m/s. */
  velocity: number;
};

export type InclineForces = {
  weight: number;
  normal: number;
  parallelWeight: number;
  friction: number;
  maximumStaticFriction: number;
  acceleration: number;
  slides: boolean;
  thresholdAngleDeg: number;
};

export const INCLINE_TRAVEL_METRES = 2.4;
const GRAVITY = 9.8;
const MAX_DELTA_SECONDS = 0.05;

export function getInclineForces(
  parameters: InclineParameters,
  velocity = 0,
): InclineForces {
  const mass = Math.max(0.1, parameters.mass);
  const angleDeg = Math.min(80, Math.max(0, parameters.angleDeg));
  const frictionCoefficient = Math.min(1, Math.max(0, parameters.friction));
  const angle = (angleDeg * Math.PI) / 180;
  const weight = mass * GRAVITY;
  const normal = weight * Math.cos(angle);
  const parallelWeight = weight * Math.sin(angle);
  const maximumStaticFriction = frictionCoefficient * normal;
  const isMoving = Math.abs(velocity) > 1e-4;
  const slides = isMoving || parallelWeight > maximumStaticFriction + 1e-8;

  if (!slides) {
    return {
      weight,
      normal,
      parallelWeight,
      friction: parallelWeight,
      maximumStaticFriction,
      acceleration: 0,
      slides: false,
      thresholdAngleDeg: (Math.atan(frictionCoefficient) * 180) / Math.PI,
    };
  }

  const direction = isMoving ? Math.sign(velocity) : 1;
  const friction = frictionCoefficient * normal;
  const acceleration = GRAVITY * Math.sin(angle) - direction * friction / mass;

  return {
    weight,
    normal,
    parallelWeight,
    friction,
    maximumStaticFriction,
    acceleration,
    slides: true,
    thresholdAngleDeg: (Math.atan(frictionCoefficient) * 180) / Math.PI,
  };
}

export function advanceInclineMotion(
  state: InclineMotionState,
  parameters: InclineParameters,
  deltaSeconds: number,
): InclineMotionState & { finished: boolean } {
  const delta = Math.min(MAX_DELTA_SECONDS, Math.max(0, deltaSeconds));
  const forces = getInclineForces(parameters, state.velocity);

  if (delta === 0 || (!forces.slides && Math.abs(state.velocity) < 1e-4)) {
    return { ...state, finished: false };
  }

  let velocity = state.velocity + forces.acceleration * delta;
  if (state.velocity > 0 && velocity < 0) velocity = 0;
  if (state.velocity < 0 && velocity > 0) velocity = 0;

  const position = Math.min(
    INCLINE_TRAVEL_METRES,
    Math.max(0, state.position + ((state.velocity + velocity) / 2) * delta),
  );
  const finished = position === 0 || position === INCLINE_TRAVEL_METRES;

  return {
    position,
    velocity: finished ? 0 : velocity,
    finished,
  };
}
