import streamDeck from "@elgato/streamdeck";
import {
	getAppEndpoint,
	getSonarEndpoint,
	getChannelProfiles,
	getSelectedProfiles,
	setSelectedProfile,
	type ProfileOption,
} from "steelseries-sonar-sdk";

import { ProfileChannel } from "../types/profileChannel";
import { toSdkProfileChannel } from "../functions/toSdkProfileChannel";

async function getCachedSonarEndpoint(): Promise<string> {
	const appEndpoint = await getAppEndpoint();
	return getSonarEndpoint(appEndpoint);
}

export async function getProfilesForChannel(
	channel: ProfileChannel,
	favoritesOnly = false
): Promise<ProfileOption[] | null> {
	try {
		const sonarEndpoint = await getCachedSonarEndpoint();

		return await getChannelProfiles(
			sonarEndpoint,
			toSdkProfileChannel(channel),
			favoritesOnly
		);
	} catch {
		return null;
	}
}

export async function getSelectedProfileForChannel(
	channel: ProfileChannel
): Promise<ProfileOption | null> {
	try {
		const sonarEndpoint = await getCachedSonarEndpoint();
		streamDeck.logger.info(`[EQ] sonarEndpoint=${sonarEndpoint}`);

		const selectedProfiles = await getSelectedProfiles(sonarEndpoint);
		streamDeck.logger.info(
			`[EQ] selectedProfiles=${JSON.stringify(selectedProfiles)}`
		);

		const sdkChannel = toSdkProfileChannel(channel);
		streamDeck.logger.info(`[EQ] channel=${channel} sdkChannel=${sdkChannel}`);

		const match =
			selectedProfiles.find((profile) => profile.channel === sdkChannel) ?? null;

		streamDeck.logger.info(`[EQ] match=${JSON.stringify(match)}`);

		return match;
	} catch (error) {
		streamDeck.logger.error(
			`[EQ] getSelectedProfileForChannel failed: ${
				error instanceof Error ? error.stack || error.message : String(error)
			}`
		);
		return null;
	}
}

export async function selectProfileById(
	profileId: string
): Promise<ProfileOption | null> {
	try {
		const sonarEndpoint = await getCachedSonarEndpoint();
		return await setSelectedProfile(sonarEndpoint, profileId);
	} catch {
		return null;
	}
}