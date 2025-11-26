import { C02PacketUseEntity, Prefix, EntityArmorStand, EntityPlayer, rightClick, snapTo, calcYawPitch, getNameByClass, Forward, startWalk, stopWalk} from "../utils/utils";
import Pathfinder from "../utils/pathUtils"
import Settings from "../../config"
import {getLastSentLook, registerWhen} from "../../../BloomCore/utils/Utils"
import leapHelper from "../utils/leapUtils"

let autoRun
let lastClick
let lastSnap

const relicBoxes = [
    {
        coordinates: {
            minX: 90,
            minZ: 54,
            maxX: 94,
            maxZ: 58
        }, 
        dragon: "&6Orange",
        aim: { x: 58, y: 7.5, z: 43} 
    },
    {
        coordinates: {
            minX: 18,
            minZ: 57,
            maxX: 22,
            maxZ: 61
        }, 
        dragon: "&cRed",
        aim: { x: 51, y: 6.5, z: 42.87} 
    }
];  

function getDragInfo(x, z) {
    for (let box of relicBoxes) {
        if (x >= box.coordinates.minX && x <= box.coordinates.maxX &&
            z >= box.coordinates.minZ && z <= box.coordinates.maxZ) {
            return box;
        }
    }
    return null;
}




register("tick", () => {
    if (!Settings().RelicTriggerbot) return;
    if (Date.now() - lastClick < 2000) return;
    const lookingAt = Player.lookingAt()
    if (!(lookingAt instanceof Entity)) return;

    const mcEntity = lookingAt.entity
    if (!(mcEntity instanceof EntityArmorStand)) return;
    const entityWornHelmet = mcEntity.func_82169_q(3)
    if (!entityWornHelmet) return
    const helmetName = ChatLib.removeFormatting(new Item(entityWornHelmet).getName())
    console.log(helmetName)
    if (!helmetName.includes("Relic")) return
    rightClick()
    lastClick = Date.now()
})


let lastPickup = 0
let currentRelic = ""

register("packetSent", (packet, event) => {
    if (!Settings().RelicRotate) return;
    if (Date.now() - lastPickup < 3000) return;

    const entity = packet.func_149564_a(World.getWorld())
    if (!(entity instanceof EntityArmorStand)) return;
    const entityWornHelmet = entity.func_82169_q(3)
    if (!entityWornHelmet) return
    const helmetName = ChatLib.removeFormatting(new Item(entityWornHelmet).getName())
    if (!helmetName.includes("Relic")) return
    currentRelic = helmetName
    lastPickup = Date.now()
    leapRotate.register()


    if (!Settings().RelicLeap) return;
    Client.scheduleTask(Settings().RelicLeapDelay, () => {
        let inventoryName = Player.getContainer()?.getName()
        if (inventoryName !== "Spirit Leap") return;
        let leapclass = Settings().RelicLeapClass
        if (!leapclass) return;
        let leapign = getNameByClass(leapclass)
        if (!leapign || leapign == -1) return
        clickItem(leapign)
    })
    
}).setFilteredClass(C02PacketUseEntity)

export const clickItem = (target) => {
    const items = Player?.getOpenedInventory()?.getItems();

    items.forEach((item, index) => {
        const itemName = item?.getName()?.removeFormatting()?.toLowerCase();

        if (itemName?.includes(target.toLowerCase())) {
            selectedInventoryIndex = index;
            Player.getContainer().click(selectedInventoryIndex);
        } 
        
    });
};



const relicCoordinates = {
    "Corrupted Orange Relic": { x: 57, y: 7, z: 42 },
    "Corrupted Blue Relic": { x: 59, y: 7, z: 44 },
    "Corrupted Red Relic": { x: 51, y: 7, z: 42 },
    "Corrupted Green Relic": { x: 49, y: 7, z: 44 },
    "Corrupted Purple Relic": { x: 54, y: 7, z: 41 }
};

const placeRelic = register("DrawBlockHighlight", () => {
    const la = Player.lookingAt()
    if (!la || !(la instanceof Block)) return
    let x = la.getX()
    let y = la.getY()
    let z = la.getZ()

    let coords = relicCoordinates[currentRelic]; 
    if (coords.x !== x || coords.y !== y || coords.z !== z) return;
    
    rightClick()
    placeRelic.unregister()
    
}).unregister()


const leapRotate = register("chat", (player, event) => {
    if (!currentRelic || !(currentRelic in relicCoordinates)) return;

    let coords = relicCoordinates[currentRelic]; 
    const [yaw, pitch] = calcYawPitch({x:coords.x + 0.5, y:coords.y + 0.5, z:coords.z + 0.5}); 
    snapTo(yaw, pitch); 

    Player.setHeldItemIndex(8);
    leapRotate.unregister()
    
    if (!Settings().RelicPlace) return;
    placeRelic.register()

}).setCriteria(/^You have teleported to (\w+)!$/).unregister();


/*
Corrupted Orange Relic
Corrupted Blue Relic
Corrupted Red Relic
Corrupted Green Relic
Corrupted Purple Relic
*/

// register("tick", () => {
//     if (!Settings().RelicTriggerbot) return;
//     if (Date.now() - lastClick < 1000) return;
//     const lookingAt = Player.lookingAt()
//     if (!(lookingAt instanceof Entity)) return;

//     const mcEntity = lookingAt.entity
//     if (!(mcEntity instanceof EntityArmorStand)) return
//     if (!(getDragInfo(lookingAt.getX(), lookingAt.getZ()))) return;
    
//     rightClick()
//     lastClick = Date.now()


// })


// register("packetSent", (packet, event) => {
//     if (!Settings().RelicLook) return;
//     if (Date.now() - lastSnap < 3000) return;

//     const entity = packet.func_149564_a(World.getWorld())
//     if (!entity) return;
    
//     if (entity instanceof EntityPlayer) return;

//     let entityClicked = new Entity(entity)

//     if (!(entityClicked.getY() < 15)) return; 

//     let dragInfo = getDragInfo(entityClicked.getX(), entityClicked.getZ())
//     if (!dragInfo) return;

//     ChatLib.chat(Prefix + "&aRotating towards " + dragInfo.dragon)

//     Pathfinder.addPath(dragInfo.aim.x, dragInfo.aim.y, dragInfo.aim.z, false, false, [0, 0], false);

//     lastSnap = Date.now()
//     autoRun = true

//     Client.scheduleTask(0, () => {
//         snapTo(yaw,pitch+0.05)
//     })
//     Client.scheduleTask(1, () => {
//         snapTo(yaw,pitch-0.05)
//     })

    
// }).setFilteredClass(C02PacketUseEntity);

// registerWhen(register("renderOverlay", () => {
//     const blockID = Player.lookingAt()?.getType()?.getID();
//     if (blockID !== 118 && blockID !== 145) return;
//     rightClick()
//     Pathfinder.finishPath()
//     Client.scheduleTask(20, () => {
//         Pathfinder.addPath(54, 5.75, 76, false, false, [0, 0], true)
//     })
//     autoRun = false
// }), () => autoRun && Settings().RunMid)

