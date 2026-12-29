import * as THREE from "three";

export class ThirdPersonCamera {
  constructor(camera, inputManager, options = {}) {
    this.camera = camera;
    this.input = inputManager;

    this.yaw = options.yaw ?? 0;
    this.pitch = options.pitch ?? 0.24;
    this.minPitch = options.minPitch ?? -0.35;
    this.maxPitch = options.maxPitch ?? 1.15;

    this.distance = options.distance ?? 6.2;
    this.targetDistance = this.distance;
    this.followSmoothing = options.followSmoothing ?? 10;

    this.currentLookAt = new THREE.Vector3();
    this.desiredPos = new THREE.Vector3();
    this._raycaster = new THREE.Raycaster();
    this._dir = new THREE.Vector3();
  }

  setModeDistance(mode = "foot") {
    if (mode === "vehicle") this.targetDistance = 9.5;
    else if (mode === "indoor") this.targetDistance = 3.2;
    else this.targetDistance = 6.2;
  }

  getYaw() {
    return this.yaw;
  }

  update(dt, focusPoint, colliders = []) {
    const look = this.input.consumeLookDelta();
    this.yaw += look.x;
    this.pitch = THREE.MathUtils.clamp(this.pitch + look.y, this.minPitch, this.maxPitch);

    const alpha = 1 - Math.exp(-this.followSmoothing * dt);
    this.distance = THREE.MathUtils.lerp(this.distance, this.targetDistance, alpha);

    const horizDist = Math.cos(this.pitch) * this.distance;
    const vertOffset = Math.sin(this.pitch) * this.distance;

    this.desiredPos.set(
      focusPoint.x + Math.sin(this.yaw) * horizDist,
      focusPoint.y + 1.45 + vertOffset,
      focusPoint.z + Math.cos(this.yaw) * horizDist
    );

    let finalDist = this.distance;
    if (colliders.length > 0) {
      this._dir.subVectors(this.desiredPos, focusPoint);
      const maxLen = this._dir.length();
      if (maxLen > 0.05) {
        this._dir.normalize();
        this._raycaster.set(focusPoint, this._dir);
        this._raycaster.far = maxLen;
        const hits = this._raycaster.intersectObjects(colliders, true);
        if (hits.length > 0) finalDist = Math.max(1.2, hits[0].distance - 0.35);
      }
    }

    const clampedHoriz = Math.cos(this.pitch) * finalDist;
    const clampedVert = Math.sin(this.pitch) * finalDist;

    this.camera.position.lerp(
      new THREE.Vector3(
        focusPoint.x + Math.sin(this.yaw) * clampedHoriz,
        focusPoint.y + 1.45 + clampedVert,
        focusPoint.z + Math.cos(this.yaw) * clampedHoriz
      ),
      alpha
    );

    this.currentLookAt.lerp(
      new THREE.Vector3(focusPoint.x, focusPoint.y + 1.35, focusPoint.z),
      alpha
    );
    this.camera.lookAt(this.currentLookAt);
  }
}
