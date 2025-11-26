import Settings from "../../config"
import * as packetOpenWindow from "../events/packetOpenWindow";
import * as packetSetSlot from "../events/packetSetSlot";
import * as closeWindow from "../events/closeWindow";
import {registerWhen} from "../../../BloomCore/utils/Utils"

import Settings from "../../config"

const C0EPacketClickWindow = Java.type("net.minecraft.network.play.client.C0EPacketClickWindow");

let inTerminal = false;
let cwid = -1;
const slots = [];
let windowSize = 0;
let progress = [0, 4];
let progress2 = [0, 0];

function resetStuff() {
    inMelody = false
}




packetOpenWindow.addListener((title, windowId, _, slotCount) => {
	cwid = windowId;
	const melodyMatch = title.match(/^Click the button on time!$/);
	if (melodyMatch !== null) {
		if (!Settings().AutoMelody) return;
		inTerminal = true;
		while (slots.length) slots.pop();
		windowSize = slotCount;
	} else {
		inTerminal = false;
	}
});

closeWindow.addListener(() => {
	inTerminal = false;
});

packetSetSlot.addListener((itemStack, slot) => {
	if (!inTerminal) return;
	if (slot < 0) return;
	if (slot >= windowSize) return;
	if (itemStack !== null) {
		const item = new Item(itemStack);
		slots[slot] = {
			slot,
			id: item.getID(),
			meta: item.getMetadata(),
			size: item.getStackSize(),
			name: ChatLib.removeFormatting(item.getName()),
			enchanted: item.isEnchanted()
		};
		if (slots[slot].id === 160 && slots[slot].meta === 5) {
			const correct = slots.find(slot => slot && slot.id === 160 && slot.meta === 2)?.slot - 1;
			const button = Math.floor(slot / 9) - 1;
			const current = slot % 9 - 1;
			progress[0] = button;
            progress2[0] = current;
            progress2[1] = correct;
            if (current !== correct) return;
			const buttonSlot = button * 9 + 16;

			Client.scheduleTask(0, () => {click(buttonSlot, 0);})
			if ((Settings().MelodySkip && (current === 0 || current === 4))) {
				if (button <= 3) Client.scheduleTask(1, () => {click(buttonSlot + 9, 0)})
				if (button <= 2) Client.scheduleTask(2, () => {click(buttonSlot + 18, 0)})
				if (button <= 1) Client.scheduleTask(3, () => {click(buttonSlot + 27, 0)})
			}
		}
	} else {
		slots[slot] = null;
	}
});


function click(slot, button) {
	if (slot === undefined || button === undefined) return;
	Client.sendPacket(new C0EPacketClickWindow(cwid, slot, button, 0, null, 0));
}



registerWhen(register("renderOverlay", () => {
	if (!inTerminal || !Settings().MelodyInvwalk) return
    let inTerminalText = "&3In Terminal";
    inTerminalText += " (Melody)";

    const scale = 1.5;
    Renderer.scale(scale);
    Renderer.drawStringWithShadow(inTerminalText, (Renderer.screen.getWidth() / scale - Renderer.getStringWidth(inTerminalText)) / 2, Renderer.screen.getHeight() / scale / 2 + 10);

    let melodyProgress = " §b[" + progress[0] + "/" + progress[1] + "]";
        const visualizer = ["§8=", "§8=", "§8=", "§8=", "§8="];
        visualizer[progress2[1]] = "§d=";
        visualizer[progress2[0]] = "§a=";
        melodyProgress += " §7[" + visualizer.join("") + "§7]";

    Renderer.scale(scale)
    Renderer.drawStringWithShadow(melodyProgress, (Renderer.screen.getWidth() / scale - Renderer.getStringWidth(melodyProgress)) / 2, Renderer.screen.getHeight() / scale / 2 + 20)
}), () => (inTerminal && Settings().MelodyInvwalk))




