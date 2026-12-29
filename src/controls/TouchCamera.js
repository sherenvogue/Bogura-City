export class TouchCamera {
  constructor(targetElement, inputManager, options = {}) {
    this.target = targetElement;
    this.input = inputManager;
    this.sensitivityX = options.sensitivityX ?? 0.0065;
    this.sensitivityY = options.sensitivityY ?? 0.0052;
    this.activePointerId = null;
    this.lastPos = { x: 0, y: 0 };

    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);

    this.target.addEventListener("pointerdown", this._onPointerDown);
    this.target.addEventListener("pointermove", this._onPointerMove);
    this.target.addEventListener("pointerup", this._onPointerUp);
    this.target.addEventListener("pointercancel", this._onPointerUp);
    this.target.addEventListener("lostpointercapture", this._onPointerUp);
  }

  _onPointerDown(e) {
    const isRightZone = e.clientX >= window.innerWidth * 0.32;
    if (!isRightZone || this.activePointerId !== null) return;
    if (e.target.closest("button, .bv-joystick")) return;

    this.activePointerId = e.pointerId;
    this.lastPos.x = e.clientX;
    this.lastPos.y = e.clientY;
    try {
      this.target.setPointerCapture(e.pointerId);
    } catch {
      // Ignore unsupported pointer capture
    }
  }

  _onPointerMove(e) {
    if (e.pointerId !== this.activePointerId) return;
    const dx = e.clientX - this.lastPos.x;
    const dy = e.clientY - this.lastPos.y;
    this.lastPos.x = e.clientX;
    this.lastPos.y = e.clientY;
    this.input.addLookDelta(-dx * this.sensitivityX, -dy * this.sensitivityY);
  }

  _onPointerUp(e) {
    if (e.pointerId !== this.activePointerId) return;
    this.activePointerId = null;
  }

  dispose() {
    this.target.removeEventListener("pointerdown", this._onPointerDown);
    this.target.removeEventListener("pointermove", this._onPointerMove);
    this.target.removeEventListener("pointerup", this._onPointerUp);
    this.target.removeEventListener("pointercancel", this._onPointerUp);
    this.target.removeEventListener("lostpointercapture", this._onPointerUp);
  }
}
