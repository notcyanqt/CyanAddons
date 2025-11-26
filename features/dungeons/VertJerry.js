
import Settings from "../../config";
import { isPlayerInBox } from "../utils/utils";

const S12PacketEntityVelocity = Java.type("net.minecraft.network.play.server.S12PacketEntityVelocity")

register("packetReceived", (packet, event) => {
    if (!Settings().VertJerry) return;
    const playerEntityID = Player.getPlayer().func_145782_y()
    const packetMotionY = packet.func_149410_e()
    if (packet.func_149412_c() !== playerEntityID || packetMotionY !== 4800) return
    if (Settings().VertCore && !isPlayerInBox(55, 127, 128, 62, 113, 96)) return;

    cancel(event)
    try {
        new S12PacketEntityVelocity(playerEntityID, Player.getMotionX(), packetMotionY/8000, Player.getMotionZ()).func_148833_a(Client.getConnection())
    } catch (error) {}
}).setFilteredClass(S12PacketEntityVelocity)