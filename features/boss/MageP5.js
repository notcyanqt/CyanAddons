// import { registerWhen } from "../../../BloomCore/utils/Utils";
// import dragHelper, { onDragDeath, onDragParticles, onDragSpawn } from "../utils/dragUtils";
// import Pathfinder from "../utils/pathUtils";
// import playerUtils from "../utils/playerUtils";
// import serverRotations from "../utils/serverRotations";
// import { calcYawPitch, getItemSlot, rightClick, useItem, getClass, stopuseItem, snapTo, S32PacketConfirmTransaction, doJump } from "../utils/utils";

// let shouldP5 = false;
// let dragonCount = 0;
// let lastPrio = "";
// let currentPrio = "";
// let attackEntity = null;
// let ticksdown = 0;
// let didSpray = false;

// const dragonSpots = [
//     { dragon: "orange", debuffSpot: { x: 83, y: 8, z: 57, shouldJump: true, snap: true, yawPitch: [-64.5, -80.6], ignoreY: true }, aim: { x: 82, y: 17, z: 57 } },
//     { dragon: "blue", debuffSpot: { x: 82, y: 8, z: 97, shouldJump: true, snap: true, yawPitch: [-64.5, -80.6], ignoreY: true }, aim: { x: 82, y: 21, z: 96 } },
//     { dragon: "red", debuffSpot: { x: 27, y: 8, z: 56, shouldJump: true, snap: true, yawPitch: [-64.5, -80.6], ignoreY: true }, aim: { x: 27, y: 21, z: 56 } },
//     { dragon: "green", debuffSpot: { x: 27, y: 8, z: 91, shouldJump: true, snap: true, yawPitch: [-64.5, -80.6], ignoreY: true }, aim: { x: 27, y: 23, z: 91 } },
//     { dragon: "purple", debuffSpot: { x: 56, y: 9, z: 126, shouldJump: true, snap: true, yawPitch: [-64.5, -80.6], ignoreY: true }, aim: { x: 56, y: 15, z: 124 } }
// ];

// register("chat", () => {
//     let currentClass = getClass();
//     if (currentClass !== "Mage") return;
//     shouldP5 = true;
// }).setCriteria("[BOSS] Wither King: I no longer wish to fight, but I know that will not stop you.");

// register("worldLoad", () => {
//     dragonCount = 0;
//     lastPrio = "";
//     currentPrio = "";
// });

// onDragParticles(() => {
//     Client.scheduleTask(1, () => {
//         currentPrio = dragHelper.getPrio();
//         if (lastPrio === currentPrio || !currentPrio) return;

//         dragonCount++;
//         let currentPath = dragonSpots.find(stack => stack.dragon === currentPrio);
//         if (!currentPath) return;

//         lastPrio = currentPrio;
//         Pathfinder.addPath(
//             currentPath.debuffSpot.x,
//             currentPath.debuffSpot.y,
//             currentPath.debuffSpot.z,
//             currentPath.debuffSpot.shouldJump,
//             currentPath.debuffSpot.snap,
//             currentPath.debuffSpot.yawPitch,
//             currentPath.debuffSpot.ignoreY
//         );
//     });

//     if (dragonCount > 0) return;
//     ticksdown = 100;
//     Client.scheduleTask(40, () => {
//         debuff.register();
//     });
// });

// onDragSpawn((color) => {
//     if (color !== currentPrio) return;

//     const dragInfo = dragHelper.getDragInfo(currentPrio);
//     if (!dragInfo) return;

//     attackEntity = dragInfo.dragEntity;
//     Client.scheduleTask(2, () => {
//         attack.register();
//         playerUtils.setHeldItem("midas");
//     });
// });

// onDragDeath((color) => {
//     if (color !== currentPrio) return;

//     attack.unregister();
//     serverRotations.resetRotation();
//     playerUtils.disableAC();
//     attackEntity = null;
//     currentPrio = null;
//     didSpray = false;

//     Pathfinder.addPath(55, 7, 85, true, false, [0, 0], true);
//     playerUtils.setHeldItem("rag", () => {
//         rightClick();
//     });
// });

// const attack = register("tick", () => {
//     if (!attackEntity) return;

//     let targetX = attackEntity.getX();
//     let targetY = attackEntity.getY();
//     let targetZ = attackEntity.getZ();  
//     const [yaw, pitch] = calcYawPitch({ x: targetX, y: targetY, z: targetZ });

//     serverRotations.setRotation(yaw, pitch);
//     playerUtils.enableAC(10, 14);
// }).unregister();

// const debuff = register("packetReceived", () => {
//     currentPrio = dragHelper.getPrio();
//     const dragInfo = dragHelper.getDragInfo(currentPrio);
//     if (!dragInfo) return;

//     ChatLib.chat("draginfo");
//     if (dragInfo.tillSpawn > 10) {
//         ChatLib.chat("swapping to breath");
//         playerUtils.setHeldItem("breath");

//         if (ticksdown === 0) {
//             useItem();
//         }

//         if (ticksdown === 9) {
//             stopuseItem();
//             ticksdown = 0;
//             return;
//         }
//     }

//     if (dragInfo.tillSpawn < 4) {
//         if (didSpray) return;
//         didSpray = true;

//         stopuseItem();
//         doJump();
//         ChatLib.chat("swapping to spray");
//         playerUtils.setHeldItem("spray", () => {
//             rightClick();
//         });

//         debuff.unregister();
//     }

//     ticksdown++;
// }).setFilteredClass(S32PacketConfirmTransaction).unregister();

// register("command", (arg) => {
//     didSpray = false;
//     dragHelper._simParticles(arg);
//     ticksdown = 0;
// }).setName("dragparticle");

// register("command", (arg) => {
//     dragHelper._simDragDeath(arg);
// }).setName("dragdeath");

// register("command", (arg) => {
//     dragHelper._simDragSpawn(arg);
// }).setName("dragspawn");
