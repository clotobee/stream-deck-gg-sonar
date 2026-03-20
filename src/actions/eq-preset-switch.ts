import {
	action,
	KeyDownEvent,
	SingletonAction,
	WillAppearEvent,
} from "@elgato/streamdeck";

import {
	getAppEndpoint,
	getSonarEndpoint,
	getSelectedProfiles,
	setSelectedProfile,
} from "steelseries-sonar-sdk";

type ActionSettings = {};

const TARGET_PROFILE_ID = "c23b1568-0016-438c-8d6d-464ecf6da9c1";

@action({ UUID: "com.harleycodes.steelseries-gg-sonar.eq-preset-switch" })
export class EqPresetSwitch extends SingletonAction<ActionSettings> {
	override async onWillAppear(
		ev: WillAppearEvent<ActionSettings>
	): Promise<void> {
		try {
			const app = await getAppEndpoint();
			const sonar = await getSonarEndpoint(app);
			const profiles = await getSelectedProfiles(sonar);

			const gameProfile = (profiles as any[]).find((p) => p.channel === "game");

			if (!gameProfile) {
				await ev.action.setTitle("NO GAME");
				return;
			}

			await ev.action.setTitle(gameProfile.name);
		} catch {
			await ev.action.setTitle("ERR");
		}
	}

	override async onKeyDown(
	ev: KeyDownEvent<ActionSettings>
): Promise<void> {
	try {
		const app = await getAppEndpoint();
		const sonar = await getSonarEndpoint(app);
		const result = await setSelectedProfile(sonar, TARGET_PROFILE_ID);

		await ev.action.setTitle(result.name);
	} catch {
		await ev.action.setTitle("ERR");
	}
}
}