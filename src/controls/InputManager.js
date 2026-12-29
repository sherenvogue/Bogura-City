export class InputManager {
  constructor() {
    this.keys = new Set();
    this.moveVector = { x: 0, y: 0 };
    this.sprintHeld = false;
    this.lookDelta = { x: 0, y: 0 };
    this.listeners = new Map();

    this._onKeyDown = this._onKeyDown.bind(this);
    this._onKeyUp = this._onKeyUp.bind(this);
    this._onBlur = this._onBlur.bind(this);
    this._onVisibilityChange = this._onVisibilityChange.bind(this);

    window.addEventListener("keydown", this._onKeyDown, { passive: false });
    window.addEventListener("keyup", this._onKeyUp);
    window.addEventListener("blur", this._onBlur);
    document.addEventListener("visibilitychange", this._onVisibilityChange);
  }

  on(eventName, handler) {
    if (!this.listeners.has(eventName)) this.listeners.set(eventName, new Set());
    this.listeners.get(eventName).add(handler);
    return () => this.off(eventName, handler);
  }

  off(eventName, handler) {
    this.listeners.get(eventName)?.delete(handler);
  }

  emit(eventName, payload) {
    this.listeners.get(eventName)?.forEach((fn) => fn(payload));
  }

  setJoystickVector(x, y) {
    this.moveVector.x = x;
    this.moveVector.y = y;
  }

  addLookDelta(dx, dy) {
    this.lookDelta.x += dx;
    this.lookDelta.y += dy;
  }

  consumeLookDelta() {
    const out = { x: this.lookDelta.x, y: this.lookDelta.y };
    this.lookDelta.x = 0;
    this.lookDelta.y = 0;
    return out;
  }

  getCombinedMove() {
    let kx = 0;
    let ky = 0;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) kx += 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) kx -= 1;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) ky += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) ky -= 1;

    let x = kx !== 0 ? kx : this.moveVector.x;
    let y = ky !== 0 ? ky : this.moveVector.y;
    const mag = Math.hypot(x, y);
    if (mag > 1) {
      x /= mag;
      y /= mag;
    }

    const sprint =
      this.sprintHeld ||
      this.keys.has("ShiftLeft") ||
      this.keys.has("ShiftRight");

    return { x, y, sprint };
  }

  _onKeyDown(e) {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
      e.preventDefault();
    }
    const isRepeat = this.keys.has(e.code);
    this.keys.add(e.code);
    if (!isRepeat) this.emit("action", { code: e.code, source: "keyboard" });
  }

  _onKeyUp(e) {
    this.keys.delete(e.code);
  }

  _onVisibilityChange() {
    if (document.hidden) this.resetAll();
  }

  _onBlur() {
    this.resetAll();
  }

  resetAll() {
    this.keys.clear();
    this.moveVector.x = 0;
    this.moveVector.y = 0;
    this.lookDelta.x = 0;
    this.lookDelta.y = 0;
    this.sprintHeld = false;
    this.emit("reset");
  }

  dispose() {
    window.removeEventListener("keydown", this._onKeyDown);
    window.removeEventListener("keyup", this._onKeyUp);
    window.removeEventListener("blur", this._onBlur);
    document.removeEventListener("visibilitychange", this._onVisibilityChange);
    this.listeners.clear();
  }
}
