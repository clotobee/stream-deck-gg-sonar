import { ProfileChannel as SdkProfileChannel } from "steelseries-sonar-sdk";
import { ProfileChannel } from "../types/profileChannel";

export function toSdkProfileChannel(channel: ProfileChannel): SdkProfileChannel {
	switch (channel) {
		case "game":
			return SdkProfileChannel.Game;
		case "chat":
			return SdkProfileChannel.Chat;
		case "media":
			return SdkProfileChannel.Media;
		case "aux":
			return SdkProfileChannel.Aux;
		case "mic":
			return SdkProfileChannel.Mic;
	}
}