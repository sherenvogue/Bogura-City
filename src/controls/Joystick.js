export class Joystick {
  constructor(container, inputManager, options = {}) {
    this.container = container;
    this.input = inputManager;
    this.radius = options.radius ?? 56;
    this.deadzone = options.deadzone ?? 0.14;
    this.activePointerId = null;
    this.origin = { x: 0, y: 0 };

    this.el = document.createElement("div");
    this.el.className = "bv-joystick";
    this.el.style.cssText = `
      position: fixed;
      left: calc(var(--safe-left, 0px) + 24px);
      bottom: calc(var(--safe-bottom, 0px) + 24px);
      width: ${this.radius * 2}px;
      height: ${this.radius * 2}px;
      border-radius: 50%;
      background: rgba(15, 23, 34, 0.42);
      border: 1.5px solid rgba(212, 175, 55, 0.55);
      pointer-events: auto;
      touch-action: none;
    `;

    this.knob = document.createElement("div");
    this.knob.style.cssText = `
      position: absolute;
      left: 50%;
      top: 50%;
      width: 48px;
      height: 48px;
      margin: -24px 0 0 -24px;
      border-radius: 50%;
      background: rgba(212, 175, 55, 0.85);
      transform: translate3d(0px, 0px, 0px);
      transition: transform 60ms linear;
    `;

    this.el.appendChild(this.knob);
    this.container.appendChild(this.el);
    this._bindEvents();
  }

  _bindEvents() {
    this.el.addEventListener("pointerdown", (e) => {
      if (this.activePointerId !== null) return;
      e.preventDefault();
      this.activePointerId = e.pointerId;
      this.el.setPointerCapture(e.pointerId);
      const rect = this.el.getBoundingClientRect();
      this.origin.x = rect.left + rect.width / 2;
      this.origin.y = rect.top + rect.height / 2;
      this._updateFromPointer(e.clientX, e.clientY);
    });

    this.el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== this.activePointerId) return;
      e.preventDefault();
      this._updateFromPointer(e.clientX, e.clientY);
    });

    const release = (e) => {
      if (e.pointerId !== this.activePointerId) return;
      this.activePointerId = null;
      this.knob.style.transform = "translate3d(0px, 0px, 0px)";
      this.input.setJoystickVector(0, 0);
    };

    this.el.addEventListener("pointerup", release);
    this.el.addEventListener("pointercancel", release);
    this.el.addEventListener("lostpointercapture", release);
    this.input.on("reset", () => {
      this.activePointerId = null;
      this.knob.style.transform = "translate3d(0px, 0px, 0px)";
    });
  }

  _updateFromPointer(clientX, clientY) {
    let dx = clientX - this.origin.x;
    let dy = clientY - this.origin.y;
    const dist = Math.hypot(dx, dy);
    if (dist > this.radius) {
      dx = (dx / dist) * this.radius;
      dy = (dy / dist) * this.radius;
    }

    this.knob.style.transform = `translate3d(${dx}px, ${dy}px, 0px)`;
    const normX = dx / this.radius;
    const normY = -dy / this.radius;
    const normMag = Math.hypot(normX, normY);

    if (normMag < this.deadzone) {
      this.input.setJoystickVector(0, 0);
      return;
    }

    const scaled = (normMag - this.deadzone) / (1 - this.deadzone);
    this.input.setJoystickVector((normX / normMag) * scaled, (normY / normMag) * scaled);
  }

  dispose() {
    this.el.remove();
  }
}
