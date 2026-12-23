// 3D Interactive Hands-On Props, Zongzi Cooking Bench & Calligraphy Brush Factory
// Powers 100% Zero-Quiz-Card Stealth Performance Assessment via direct 3D Raycast interaction!

import * as THREE from '../../vendor/three/three.module.js';
import { create3DPanda, createDetailedZongziMesh } from './models.js';

function mat(color, roughness = 0.52, metalness = 0.08, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: false,
    ...extra
  });
}

/**
 * Builds a single recognizable 3D Festival Prop mesh for placing on 3D Kitchen Plates or Shipyard Pedestals!
 */
export function create3DPropModel(propId) {
  const g = new THREE.Group();

  switch (propId) {
    // ================= POOL A: WRAPPING LEAVES (db-5) =================
    case 'bamboo_leaf': {
      // Fan of 4 wide striated emerald Bamboo Leaves (青竹粽葉)
      const leafMat = mat(0x2f855a, 0.48, 0.04, { side: THREE.DoubleSide });
      const veinMat = mat(0x74c69d, 0.5);
      [-0.28, -0.09, 0.1, 0.29].forEach((ang, i) => {
        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.35, 6), leafMat);
        blade.scale.set(1, 1, 0.12);
        blade.rotation.z = ang;
        blade.rotation.x = 0.25 + i * 0.04;
        blade.position.set(ang * 0.8, 0.42, (i - 1.5) * 0.06);
        blade.castShadow = true;
        g.add(blade);

        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 1.1, 6), veinMat);
        stem.rotation.z = ang;
        stem.rotation.x = 0.25 + i * 0.04;
        stem.position.set(ang * 0.8, 0.32, (i - 1.5) * 0.06 + 0.02);
        g.add(stem);
      });
      break;
    }

    case 'red_paper': {
      // New Year Crimson Fai Chun Scroll Paper with Gold Diamond (賀年紅揮春紙)
      const redMat = mat(0xd62828, 0.45);
      const goldMat = mat(0xf4b942, 0.3, 0.35);
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 1.08), redMat);
      sheet.position.y = 0.32;
      sheet.rotation.x = 0.38;
      sheet.castShadow = true;
      g.add(sheet);

      const diamond = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.36), goldMat);
      diamond.position.set(0, 0.34, 0);
      diamond.rotation.x = 0.38;
      diamond.rotation.y = Math.PI / 4;
      g.add(diamond);

      [-0.52, 0.52].forEach((rz) => {
        const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.78, 10), goldMat);
        roller.rotation.z = Math.PI / 2;
        roller.position.set(0, 0.32 - rz * Math.sin(0.38), rz * Math.cos(0.38));
        g.add(roller);
      });
      break;
    }

    case 'maple_branch': {
      // Autumn Fiery Red-Orange Maple Branch (秋日紅楓葉)
      const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 1.1, 7), mat(0x6d4226));
      twig.position.y = 0.45;
      twig.rotation.z = 0.2;
      g.add(twig);
      const mapleCols = [0xe63946, 0xf4a261, 0xd9483b, 0xe76f51, 0xf77f00];
      for (let i = 0; i < 5; i++) {
        const starLeaf = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), mat(mapleCols[i], 0.55));
        starLeaf.scale.set(1.1, 1.1, 0.25);
        starLeaf.position.set((i - 2) * 0.18, 0.38 + (i % 2) * 0.26, (i % 3 - 1) * 0.08);
        starLeaf.castShadow = true;
        g.add(starLeaf);
      }
      break;
    }

    case 'peach_twig': {
      // Spring Pink Peach Blossom Branch (新春桃花枝)
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.05, 1.15, 7), mat(0x5e371d));
      branch.position.y = 0.48;
      branch.rotation.z = -0.25;
      g.add(branch);
      const petalMat = mat(0xff8fab, 0.5);
      const centerMat = mat(0xffd166, 0.4);
      [
        [-0.2, 0.75, 0.08],
        [0.12, 0.88, -0.04],
        [0.05, 0.52, 0.1],
        [-0.14, 0.35, -0.06]
      ].forEach(([bx, by, bz]) => {
        const flower = new THREE.Group();
        flower.position.set(bx, by, bz);
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2;
          const petal = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), petalMat);
          petal.scale.set(1, 0.4, 1);
          petal.position.set(Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1);
          flower.add(petal);
        }
        flower.add(new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), centerMat));
        g.add(flower);
      });
      break;
    }

    // ================= POOL B: ZONGZI FILLINGS (db-2) =================
    case 'sticky_rice': {
      // Wooden Bowl of White Sticky Rice, Green Mung Beans, Braised Pork & Golden Salted Egg Yolk + Cotton Twine!
      const bowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.56, 0.36, 0.38, 18),
        mat(0x9c6644, 0.72)
      );
      bowl.position.y = 0.22;
      bowl.castShadow = true;
      g.add(bowl);

      const riceMound = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), mat(0xfffdf7, 0.65));
      riceMound.scale.set(1, 0.52, 1);
      riceMound.position.y = 0.38;
      g.add(riceMound);

      // Mung bean scoop & braised pork cube & glowing golden salted egg yolk
      const mung = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), mat(0xd9c96c, 0.7));
      mung.scale.set(1.1, 0.55, 0.9);
      mung.position.set(-0.18, 0.52, 0.1);
      g.add(mung);

      const pork = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.22), mat(0x8d3b24, 0.5));
      pork.position.set(0.18, 0.53, 0.12);
      pork.rotation.y = 0.4;
      g.add(pork);

      const yolk = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 14, 14),
        mat(0xff9f1c, 0.28, 0.1, { emissive: 0xe85d04, emissiveIntensity: 0.22 })
      );
      yolk.position.set(0.02, 0.58, -0.08);
      g.add(yolk);

      // Spool of natural cotton twine beside bowl
      const spool = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 16), mat(0xd93829, 0.6));
      spool.rotation.x = Math.PI / 2;
      spool.position.set(0.45, 0.12, 0.32);
      g.add(spool);
      break;
    }

    case 'mooncake_mold': {
      // Mid-Autumn Carved Wooden Mooncake Mold + Golden Round Baked Mooncake
      const paddleMold = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 1.05), mat(0x7f4f24, 0.78));
      paddleMold.position.set(-0.16, 0.15, 0);
      paddleMold.rotation.y = 0.25;
      paddleMold.castShadow = true;
      g.add(paddleMold);

      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 16), mat(0xd9822b, 0.42));
      cake.position.set(0.24, 0.2, 0.12);
      cake.castShadow = true;
      g.add(cake);

      const stampTop = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 12), mat(0xf4b942, 0.35));
      stampTop.position.set(0.24, 0.31, 0.12);
      g.add(stampTop);
      break;
    }

    case 'tangyuan_bowl': {
      // Blue-and-white Porcelain Bowl with Pink & White Sweet Tangyuan Balls in Soup
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.34, 0.38, 18), mat(0xeef4fa, 0.28));
      bowl.position.y = 0.22;
      bowl.castShadow = true;
      g.add(bowl);

      const blueRim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.03, 8, 22), mat(0x2b59c3, 0.3));
      blueRim.rotation.x = Math.PI / 2;
      blueRim.position.y = 0.41;
      g.add(blueRim);

      const soup = new THREE.Mesh(new THREE.CircleGeometry(0.5, 18), mat(0xfdf0d5, 0.2));
      soup.rotation.x = -Math.PI / 2;
      soup.position.y = 0.38;
      g.add(soup);

      [
        [-0.18, 0.44, 0.08, 0xffffff],
        [0.18, 0.44, 0.1, 0xffafcc],
        [0.0, 0.45, -0.16, 0xffffff],
        [-0.06, 0.44, 0.22, 0xffafcc]
      ].forEach(([tx, ty, tz, col]) => {
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), mat(col, 0.3));
        ball.position.set(tx, ty, tz);
        g.add(ball);
      });
      break;
    }

    case 'cupcake_plate': {
      // Frosted Pink Berry Cupcake with Cherry on Top
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.24, 0.38, 14), mat(0xf4a261, 0.65));
      cup.position.y = 0.22;
      cup.castShadow = true;
      g.add(cup);

      const swirl1 = new THREE.Mesh(new THREE.SphereGeometry(0.33, 14, 12), mat(0xff8fab, 0.45));
      swirl1.scale.set(1, 0.7, 1);
      swirl1.position.y = 0.48;
      g.add(swirl1);

      const swirl2 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), mat(0xffb3c6, 0.45));
      swirl2.position.y = 0.65;
      g.add(swirl2);

      const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), mat(0xd90429, 0.2));
      cherry.position.y = 0.84;
      g.add(cherry);
      break;
    }

    // ================= POOL C: PROW FIGUREHEADS (db-1) =================
    case 'dragon_head_prop': {
      // Sculpted Carved Dragon Head Sculpture with Golden Antlers, Whiskers & Pearl
      const emeraldMat = mat(0x2f7d6d, 0.36);
      const redMat = mat(0xc93b2b, 0.36);
      const goldMat = mat(0xf4b942, 0.28, 0.45);
      const whiteMat = mat(0xfffdf5, 0.3);

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.55, 12), emeraldMat);
      neck.position.set(0, 0.28, 0.12);
      neck.rotation.x = -0.25;
      g.add(neck);

      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 12), emeraldMat);
      skull.position.set(0, 0.65, 0.02);
      skull.castShadow = true;
      g.add(skull);

      const snout = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.44, 8, 12), redMat);
      snout.rotation.x = Math.PI / 2 + 0.1;
      snout.position.set(0, 0.62, -0.36);
      g.add(snout);

      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), goldMat);
      pearl.position.set(0, 0.46, -0.42);
      g.add(pearl);

      [-1, 1].forEach((side) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), whiteMat);
        eye.position.set(side * 0.26, 0.74, -0.16);
        g.add(eye);

        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.55, 8), goldMat);
        horn.position.set(side * 0.22, 1.12, 0.16);
        horn.rotation.x = -0.4;
        horn.rotation.z = side * -0.25;
        g.add(horn);

        const whiskerCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.18, 0.6, -0.55),
          new THREE.Vector3(side * 0.52, 0.64, -0.62),
          new THREE.Vector3(side * 0.72, 0.55, -0.28)
        ]);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(whiskerCurve, 12, 0.022, 6, false), goldMat));
      });
      break;
    }

    case 'lion_head_prop': {
      // Lunar New Year Red & White Fur Lion Dance Head with Pompoms & Single Central Horn!
      const redMat = mat(0xe63946, 0.45);
      const furMat = mat(0xfffdf8, 0.85);
      const goldMat = mat(0xffd166, 0.3, 0.35);

      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 14), redMat);
      dome.position.y = 0.54;
      dome.castShadow = true;
      g.add(dome);

      // Fluffy white fur collar & big round furry eye rims
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), furMat);
        puff.position.set(Math.cos(a) * 0.42, 0.24, Math.sin(a) * 0.42);
        g.add(puff);
      }
      [-0.22, 0.22].forEach((lx) => {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.045, 8, 16), furMat);
        rim.position.set(lx, 0.62, -0.4);
        g.add(rim);
        const pom = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), goldMat);
        pom.position.set(lx * 1.5, 0.96, -0.1);
        g.add(pom);
      });
      // Characteristic single central Lion Dance horn & forehead mirror
      const singleHorn = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.32, 8), goldMat);
      singleHorn.position.set(0, 1.08, -0.12);
      g.add(singleHorn);
      break;
    }

    case 'rabbit_lantern_prop': {
      // Glowing Mid-Autumn White Jade Rabbit Paper Lantern
      const glowWhite = mat(0xfffdf5, 0.4, 0.05, { emissive: 0xffe599, emissiveIntensity: 0.38 });
      const pinkMat = mat(0xff8fab, 0.5);

      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 14), glowWhite);
      body.scale.set(0.95, 0.88, 1.18);
      body.position.y = 0.44;
      body.castShadow = true;
      g.add(body);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), glowWhite);
      head.position.set(0, 0.72, -0.28);
      g.add(head);

      [-0.11, 0.11].forEach((ex) => {
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.34, 6, 10), pinkMat);
        ear.position.set(ex, 1.08, -0.22);
        ear.rotation.x = -0.35;
        g.add(ear);
      });
      break;
    }

    case 'swallow_kite_prop': {
      // Chung Yeung Diamond Kite with Twin Ribbons
      const kite = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.95, 4), mat(0x3a86ff, 0.48));
      kite.scale.set(1.1, 1, 0.12);
      kite.position.y = 0.65;
      kite.rotation.x = -0.25;
      kite.castShadow = true;
      g.add(kite);

      const tail1 = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.015, 0.65, 6), mat(0xffbe0b));
      tail1.position.set(-0.22, 0.25, 0.08);
      tail1.rotation.z = -0.3;
      g.add(tail1);

      const tail2 = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.015, 0.65, 6), mat(0xfb5607));
      tail2.position.set(0.22, 0.25, 0.08);
      tail2.rotation.z = 0.3;
      g.add(tail2);
      break;
    }

    // ================= POOL D: HERBS, SACHET & BANNER (db-3) =================
    case 'mugwort_flag_prop': {
      // Fragrant Mugwort & Calamus Bouquet + Embroidered Sachet + Mini Silk Pennant
      const jadeMat = mat(0x2f855a, 0.5);
      const sageMat = mat(0x68b0ab, 0.6);
      const redMat = mat(0xc93b2b, 0.42);
      const goldMat = mat(0xf4b942, 0.3, 0.35);

      for (let b = -2; b <= 2; b++) {
        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.92, 4), jadeMat);
        blade.scale.set(1, 1, 0.22);
        blade.position.set(-0.14 + b * 0.06, 0.54, 0);
        blade.rotation.z = b * 0.18;
        g.add(blade);
      }
      for (let m = 0; m < 4; m++) {
        const sprig = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13), sageMat);
        sprig.position.set(-0.14 + (m - 1.5) * 0.11, 0.34 + (m % 2) * 0.1, 0.1);
        g.add(sprig);
      }
      // Embroidered fragrant herb sachet hanging in front
      const sachet = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), redMat);
      sachet.position.set(0.22, 0.42, 0.14);
      g.add(sachet);
      const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.24, 8), goldMat);
      tassel.position.set(0.22, 0.16, 0.14);
      g.add(tassel);

      // Mini silk dragon pennant pole
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.18, 8), mat(0x8f5b34));
      pole.position.set(0.24, 0.62, -0.1);
      g.add(pole);
      const flag = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.56, 3), redMat);
      flag.rotation.z = -Math.PI / 2;
      flag.scale.set(1, 1, 0.15);
      flag.position.set(0.5, 0.95, -0.1);
      g.add(flag);
      break;
    }

    case 'firecracker_prop': {
      // Lunar New Year Hanging String of Red Firecrackers & Gold Ingot
      const redMat = mat(0xd62828, 0.4);
      const goldMat = mat(0xffd166, 0.3, 0.4);
      for (let i = 0; i < 6; i++) {
        const side = i % 2 === 0 ? -1 : 1;
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.34, 10), redMat);
        tube.position.set(side * 0.16, 0.26 + i * 0.14, 0);
        tube.rotation.z = side * 0.45;
        g.add(tube);
      }
      const knot = new THREE.Mesh(new THREE.OctahedronGeometry(0.18), goldMat);
      knot.position.set(0, 1.12, 0);
      g.add(knot);
      break;
    }

    case 'star_lantern_prop': {
      // Mid-Autumn Glowing Yellow Starfruit Lantern
      const starMat = mat(0xffbe0b, 0.35, 0.08, { emissive: 0xfb8500, emissiveIntensity: 0.42 });
      for (let r = 0; r < 5; r++) {
        const fin = new THREE.Mesh(new THREE.OctahedronGeometry(0.42), starMat);
        fin.scale.set(0.28, 1.05, 0.85);
        fin.rotation.y = (r / 5) * Math.PI * 2;
        fin.position.y = 0.58;
        g.add(fin);
      }
      const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 8), mat(0xd62828));
      tassel.position.y = 0.16;
      g.add(tassel);
      break;
    }

    case 'winter_plum_prop': {
      // White Porcelain Vase with Red Winter Plum Blossoms
      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.58, 14), mat(0xf1faee, 0.25));
      vase.position.y = 0.3;
      g.add(vase);
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.7, 7), mat(0x3d2b1f));
      branch.position.set(0, 0.74, 0);
      branch.rotation.z = 0.22;
      g.add(branch);
      [[-0.14, 0.85], [0.08, 0.98], [-0.04, 0.68]].forEach(([px, py]) => {
        const plum = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), mat(0xd90429, 0.45));
        plum.position.set(px, py, 0.06);
        g.add(plum);
      });
      break;
    }

    // ================= POOL E: RHYTHM DRUM (db-4) =================
    case 'war_drum_prop': {
      // Bulging Crimson Riveted Dragon Boat War Drum on Mini Stand + Drumsticks!
      const redMat = mat(0xc93b2b, 0.35);
      const creamMat = mat(0xfff5dc, 0.68);
      const goldMat = mat(0xf4b942, 0.3, 0.45);
      const woodMat = mat(0x6d4226, 0.78);

      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.22, 0.42), woodMat);
      stand.position.y = 0.14;
      g.add(stand);

      const barrelPts = [
        new THREE.Vector2(0.01, -0.28),
        new THREE.Vector2(0.34, -0.28),
        new THREE.Vector2(0.42, 0),
        new THREE.Vector2(0.34, 0.28),
        new THREE.Vector2(0.01, 0.28)
      ];
      const barrelGeo = new THREE.LatheGeometry(barrelPts, 18);
      barrelGeo.rotateX(Math.PI / 2);
      const drum = new THREE.Mesh(barrelGeo, redMat);
      drum.position.y = 0.56;
      drum.castShadow = true;
      g.add(drum);

      [-0.282, 0.282].forEach((dz) => {
        const head = new THREE.Mesh(new THREE.CircleGeometry(0.33, 18), creamMat);
        head.position.set(0, 0.56, dz);
        if (dz < 0) head.rotation.y = Math.PI;
        g.add(head);
      });
      for (let t = 0; t < 10; t++) {
        const a = (t / 10) * Math.PI * 2;
        const tack = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), goldMat);
        tack.position.set(Math.cos(a) * 0.35, 0.56 + Math.sin(a) * 0.35, 0.25);
        g.add(tack);
      }
      // Crossed drumsticks on top
      [-1, 1].forEach((s) => {
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.58, 7), mat(0xd99b26));
        stick.position.set(0, 1.0, 0);
        stick.rotation.z = s * 0.7;
        g.add(stick);
      });
      break;
    }

    case 'tea_set_prop': {
      // Ceramic Moon-Gazing Teapot & Two Teacups on Tray
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.5, 0.07, 16), mat(0x7f4f24));
      tray.position.y = 0.08;
      g.add(tray);

      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 12), mat(0xbc6c25, 0.4));
      pot.scale.set(1, 0.85, 1);
      pot.position.set(-0.1, 0.32, 0);
      g.add(pot);

      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 8, 12), mat(0xbc6c25, 0.4));
      handle.position.set(-0.32, 0.34, 0);
      g.add(handle);

      [0.24, 0.32].forEach((cx, idx) => {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.14, 12), mat(0xfefae0, 0.3));
        cup.position.set(cx, 0.18, idx === 0 ? -0.16 : 0.18);
        g.add(cup);
      });
      break;
    }

    case 'pillow_prop': {
      // Soft Blue Cloud Sleeping Pillow
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.28, 0.52), mat(0x90e0ef, 0.75));
      pillow.position.y = 0.24;
      pillow.rotation.y = 0.2;
      g.add(pillow);
      break;
    }

    case 'broom_basket_prop':
    default: {
      // Bamboo Sweeping Broom & Watering Can
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 8), mat(0x9c6644));
      handle.position.set(-0.12, 0.62, 0);
      handle.rotation.z = -0.2;
      g.add(handle);
      const bristles = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.48, 10), mat(0xd4a373, 0.88));
      bristles.position.set(-0.22, 0.24, 0);
      bristles.rotation.z = -0.2;
      g.add(bristles);
      break;
    }
  }

  return g;
}

/**
 * Builds the Act 1A 3D Bamboo Kitchen Table, Chef Panda, and Multi-Stage Zongzi Wrapping Mat!
 */
export function create3DZongziKitchen() {
  const root = new THREE.Group();

  // Warm sunlit wooden cooking workbench
  const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(11.5, 0.42, 4.8),
    mat(0xc8955c, 0.72)
  );
  tableTop.position.set(0, 0.85, 0.4);
  tableTop.receiveShadow = true;
  tableTop.castShadow = true;
  root.add(tableTop);

  const tableTrim = new THREE.Mesh(
    new THREE.BoxGeometry(11.68, 0.12, 4.96),
    mat(0x8f5b34, 0.76)
  );
  tableTrim.position.set(0, 1.02, 0.4);
  root.add(tableTrim);

  // Chef Panda standing cheerfully behind the kitchen counter!
  const chefPanda = create3DPanda({ isDrummer: false, headbandColor: 0x2f7d6d, scale: 1.55 });
  if (chefPanda.paddle) chefPanda.paddle.visible = false;
  chefPanda.group.position.set(0, 0.85, -2.15);
  root.add(chefPanda.group);

  // Center Bamboo Weaving Mat where the player's Zongzi is assembled step-by-step!
  const centerMat = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.22, 0.08, 24),
    mat(0xe6ccb2, 0.82)
  );
  centerMat.position.set(0, 1.1, 0.95);
  centerMat.receiveShadow = true;
  root.add(centerMat);

  const matRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.2, 0.05, 8, 28),
    mat(0x9c6644, 0.75)
  );
  matRim.rotation.x = Math.PI / 2;
  matRim.position.set(0, 1.14, 0.95);
  root.add(matRim);

  // Stage visuals on the mat:
  // 1) Spread crossed bamboo leaves
  const spreadLeaves = new THREE.Group();
  spreadLeaves.position.set(0, 1.16, 0.95);
  [-0.5, 0.5].forEach((rotY) => {
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.025, 1.75), mat(0x2f855a, 0.48));
    leaf.rotation.y = rotY;
    spreadLeaves.add(leaf);
  });
  spreadLeaves.visible = false;
  root.add(spreadLeaves);

  // 2) Scooped white sticky rice + mung beans + golden salted egg yolk on the leaves
  const riceFilling = new THREE.Group();
  riceFilling.position.set(0, 1.22, 0.95);
  const ricePile = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), mat(0xfffdf8, 0.6));
  ricePile.scale.set(1, 0.48, 1);
  riceFilling.add(ricePile);
  const yolk = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), mat(0xff9f1c, 0.28));
  yolk.position.set(0, 0.18, 0);
  riceFilling.add(yolk);
  riceFilling.visible = false;
  root.add(riceFilling);

  // 3) Half-folded bamboo leaf cone (during interactive folding taps!)
  const halfFolded = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.65, 4), mat(0x3a9d68, 0.5));
  halfFolded.position.set(0, 1.42, 0.95);
  halfFolded.visible = false;
  root.add(halfFolded);

  // 4) Completed plump tied 3D Bamboo-Leaf Pyramid Zongzi!
  const finishedZongzi = createDetailedZongziMesh(2.05);
  finishedZongzi.position.set(0, 1.54, 0.95);
  finishedZongzi.visible = false;
  root.add(finishedZongzi);

  return {
    root,
    chefPanda,
    centerMat,
    spreadLeaves,
    riceFilling,
    halfFolded,
    finishedZongzi
  };
}

/**
 * Builds 3 Interactive 3D Wooden Pedestals / Ceramic Plates with Hitboxes for Raycasting!
 */
export function create3DPedestalSlots(positions) {
  const group = new THREE.Group();
  const slots = positions.map((pos, idx) => {
    const slotGroup = new THREE.Group();
    slotGroup.position.copy(pos);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 1.04, 0.22, 22),
      mat(0xfff8eb, 0.55)
    );
    base.receiveShadow = true;
    base.castShadow = true;
    slotGroup.add(base);

    const goldRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.96, 0.055, 8, 28),
      mat(0xf4b942, 0.3, 0.35)
    );
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.y = 0.1;
    slotGroup.add(goldRing);

    const propHolder = new THREE.Group();
    propHolder.position.y = 0.14;
    slotGroup.add(propHolder);

    // Generous transparent spherical hitbox (never visible:false so Raycaster always hits reliably!)
    const hitbox = new THREE.Mesh(
      new THREE.SphereGeometry(1.28, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.001, depthWrite: false })
    );
    hitbox.position.y = 0.62;
    hitbox.userData = { slotIndex: idx };
    slotGroup.userData = { slotIndex: idx };
    slotGroup.add(hitbox);

    group.add(slotGroup);
    return { slotGroup, base, goldRing, propHolder, hitbox, idx };
  });

  return { group, slots };
}

/**
 * Builds a 3D Chinese Calligraphy Brush (朱砂金墨毛筆) for the Eye-Dotting Ritual (龍頭點睛)!
 */
export function create3DCalligraphyBrush() {
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 1.35, 12), mat(0x7f4f24, 0.6));
  handle.position.y = 0.85;
  g.add(handle);

  const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.06, 0.16, 12), mat(0xf4b942, 0.3, 0.4));
  ferrule.position.y = 0.16;
  g.add(ferrule);

  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.075, 0.28, 12),
    mat(0xd62828, 0.25, 0.1, { emissive: 0xc93b2b, emissiveIntensity: 0.45 })
  );
  tip.rotation.x = Math.PI;
  tip.position.y = -0.04;
  g.add(tip);

  // Tilt gracefully like a poised artist's hand
  g.rotation.z = 0.45;
  g.rotation.x = 0.35;
  return g;
}
