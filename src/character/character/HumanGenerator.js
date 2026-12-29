import * as THREE from 'three';

export function createHumanoid({
  skinColor = 0xc68b63,
  shirtColor = 0x1e293b,
  pantsColor = 0x0f172a,
  hairColor = 0x141110,
  heightScale = 1.0,
} = {}) {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({
    color: skinColor,
    roughness: 0.68,
    metalness: 0.02,
  });
  const shirtMat = new THREE.MeshStandardMaterial({
    color: shirtColor,
    roughness: 0.82,
    metalness: 0.04,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: pantsColor,
    roughness: 0.86,
    metalness: 0.03,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: hairColor,
    roughness: 0.78,
    metalness: 0.08,
  });
  const shoeMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.55,
    metalness: 0.15,
  });

  // Hips / Pelvis
  const hips = new THREE.Group();
  hips.position.set(0, 0.96, 0);
  root.add(hips);

  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.2, 16), pantsMat);
  pelvis.scale.set(1.15, 1, 0.82);
  hips.add(pelvis);

  // Torso + Chest + Neck + Head
  const spine = new THREE.Group();
  spine.position.set(0, 0.1, 0);
  hips.add(spine);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.34, 8, 16), shirtMat);
  torso.position.set(0, 0.24, 0);
  torso.scale.set(1.18, 1, 0.76);
  spine.add(torso);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.08, 0.12, 12), skinMat);
  neck.position.set(0, 0.53, 0.01);
  spine.add(neck);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.6, 0.02);
  spine.add(headPivot);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 20, 16), skinMat);
  head.position.set(0, 0.12, 0);
  head.scale.set(0.88, 1.08, 0.96);
  headPivot.add(head);

  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.144, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hairCap.position.set(0, 0.14, -0.01);
  hairCap.rotation.x = -0.18;
  headPivot.add(hairCap);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.055, 8), skinMat);
  nose.position.set(0, 0.11, 0.135);
  nose.rotation.x = Math.PI * 0.45;
  headPivot.add(nose);

  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), eyeMat);
  const rightEye = leftEye.clone();
  leftEye.position.set(-0.045, 0.135, 0.122);
  rightEye.position.set(0.045, 0.135, 0.122);
  headPivot.add(leftEye, rightEye);

  // Arms (Shoulder -> Upper Arm -> Elbow -> Forearm -> Hand)
  function makeArm(side) {
    const sign = side === 'left' ? -1 : 1;
    const shoulder = new THREE.Group();
    shoulder.position.set(sign * 0.25, 0.46, 0);
    spine.add(shoulder);

    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.22, 6, 12), shirtMat);
    upperArm.position.set(0, -0.14, 0);
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.29, 0);
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.21, 6, 12), skinMat);
    forearm.position.set(0, -0.13, 0);
    elbow.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), skinMat);
    hand.position.set(0, -0.27, 0.01);
    hand.scale.set(0.85, 1.1, 0.65);
    elbow.add(hand);

    return { shoulder, elbow };
  }

  // Legs (Hip -> Thigh -> Knee -> Shin -> Shoe)
  function makeLeg(side) {
    const sign = side === 'left' ? -1 : 1;
    const hipJoint = new THREE.Group();
    hipJoint.position.set(sign * 0.105, -0.04, 0);
    hips.add(hipJoint);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.32, 6, 12), pantsMat);
    thigh.position.set(0, -0.22, 0);
    hipJoint.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.45, 0);
    hipJoint.add(knee);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.33, 6, 12), pantsMat);
    shin.position.set(0, -0.22, 0);
    knee.add(shin);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.24), shoeMat);
    shoe.position.set(0, -0.44, 0.05);
    knee.add(shoe);

    return { hipJoint, knee };
  }

  const leftArm = makeArm('left');
  const rightArm = makeArm('right');
  const leftLeg = makeLeg('left');
  const rightLeg = makeLeg('right');

  root.scale.setScalar(heightScale);

  root.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return {
    group: root,
    joints: { hips, spine, headPivot, leftArm, rightArm, leftLeg, rightLeg },
    materials: { skinMat, shirtMat, pantsMat, hairMat, shoeMat },
  };
}
